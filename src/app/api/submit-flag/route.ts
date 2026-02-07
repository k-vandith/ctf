import { NextResponse } from 'next/server';
import { database } from '@/lib/firebase';
import { ref, get, update } from 'firebase/database';

const FLAGS: Record<number, string> = {
  1: "gdgctf{view_s0urce_c0de}",
  2: "gdgctf{1nclu51v17y_1of2_f7w_2of2_f4593d9d}",
  3: "gdgctf{client_side_secrets}",
  4: "gdgctf{js_v4r1able}",
  5: "gdgctf{r0b0ts_txt}",
  6: "gdgctf{c00k1e_h4ck}",
  7: "gdgctf{base64_dec0de}",
  8: "gdgctf{path_tr4v3rsal_w1z4rd_8829}"
};

const POINTS: Record<number, number> = {
  1: 100, 2: 100, 3: 200, 4: 150, 5: 150, 6: 200, 7: 200, 8: 250
};

export async function POST(request: Request) {
  try {
    const { challengeId, flag, uid } = await request.json();
    
    if (!challengeId || !flag || !uid) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const expectedFlag = FLAGS[challengeId];
    if (!expectedFlag) {
      return NextResponse.json({ error: 'Invalid challenge ID' }, { status: 400 });
    }

    // Validate flag
    if (flag.trim().toLowerCase() !== expectedFlag.toLowerCase()) {
      return NextResponse.json({ error: 'Incorrect flag' }, { status: 400 });
    }
    
    // Get user data
    const userRef = ref(database, `users/${uid}`);
    const snapshot = await get(userRef);
    
    if (!snapshot.exists()) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    const userData = snapshot.val();
    const solved = userData.solved || [];
    
    // Check if already solved
    if (solved.includes(challengeId)) {
      return NextResponse.json({ error: 'Already solved' }, { status: 400 });
    }
    
    // Update user
    const newScore = (userData.score || 0) + POINTS[challengeId];
    const newSolved = [...solved, challengeId];
    
    const updates: any = {};
    updates[`users/${uid}/score`] = newScore;
    updates[`users/${uid}/solved`] = newSolved;
    
    // Update leaderboard entry
    updates[`leaderboard/${uid}/score`] = newScore;
    updates[`leaderboard/${uid}/solved`] = newSolved;
    updates[`leaderboard/${uid}/username`] = userData.username;
    updates[`leaderboard/${uid}/lastUpdate`] = Date.now();
    
    await update(ref(database), updates);
    
    return NextResponse.json({ success: true, points: POINTS[challengeId] });
  } catch (error: any) {
    console.error('Error submitting flag:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
