import { QUESTIONS, type Pole } from '../data/questions'

export interface QuizAnswer { q: string; axis: string; choice: 'A' | 'B'; pole: Pole }

const PAIRS: [Pole, Pole][] = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]

/** Counts poles per axis and returns the 4-letter type and the percent for each pole. */
export function scoreQuiz(answers: QuizAnswer[]) {
  const count: Record<string, number> = {}
  for (const a of answers) count[a.pole] = (count[a.pole] ?? 0) + 1
  const scores: Record<string, number> = {}
  let type = ''
  for (const [x, y] of PAIRS) {
    const cx = count[x] ?? 0
    const cy = count[y] ?? 0
    const total = cx + cy || 1
    scores[x] = Math.round((cx / total) * 100)
    scores[y] = 100 - scores[x]
    type += cx >= cy ? x : y
  }
  return { type, scores }
}

export const TOTAL_QUESTIONS = QUESTIONS.length
