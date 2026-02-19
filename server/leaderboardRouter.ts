import { Router } from "express";
import { addScore, listScores } from "./leaderboardStore";

export function createLeaderboardRouter() {
  const router = Router();

  /**
   * GET /api/scores?limit=10
   *
   * TODO #1
   * Implement:
   * - Read `limit` from query string (default 10)
   * - Validate/clamp `limit` (recommended: 1..100)
   * - Return the top scores sorted by:
   *    1) score DESC (highest first)
   *    2) createdAt DESC (newest first) when scores tie
   * - Return ONLY up to `limit` rows
   */
  router.get("/scores", (req, res) => {
    let limit = Number(req.query.limit ?? 10);
    limit = Math.min(Math.max(limit, 1), 100);
    // TODO: replace placeholder implementation (no sorting, no limit validation)

    let rows = listScores().slice();
    rows.sort((a, b) => {
      if (a.score != b.score) {
        return b.score - a.score;
      } else {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
    });
    rows = rows.slice(0, limit);
    res.json(rows);
  });

  /**
   * POST /api/scores
   * body: { name: string, score: number }
   *
   * TODO #2
   * Implement:
   * - Validate input:
   *    - name: required, trimmed, 2..20 chars
   *    - score: required, integer, 0..9999
   * - On validation error, respond 400 with a helpful message
   * - On success, create a new row:
   *    { id, name, score, createdAt }
   * - Add it to the store and return the created row
   */

  router.post("/scores", (req, res) => {
    // TODO: replace placeholder implementation
    let { name, score } = req.body;
    if (name.length > 20) {
      name = name.slice(0, 20);
    } else if (name.length < 2) {
      return res
        .status(400)
        .send("Please enter a name with at least 2 letters.");
    }
    if (score < 0) {
      return res.status(400).send("Please enter a positive number");
    } else if (score > 9999) {
      return res.status(400).send("Please enter a number less than 10000");
    }
    const newRow = {
      id: crypto.randomUUID(),
      name: name,
      score: score,
      createdAt: new Date().toISOString(),
    };
    addScore(newRow);
    res.send(newRow);
  });
  return router;
}
