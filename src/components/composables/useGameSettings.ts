import { ref, computed } from 'vue'

type Difficulty = 'easy' | 'medium' | 'difficult'
type Mode = 'word' | 'text'

export function useGameSettings() {
  const selectedDifficulty = ref<Difficulty>('easy')
  const selectedMode = ref<Mode>('word')

  const testDuration = computed<number>(() => {
    if (selectedDifficulty.value === 'easy') {
      return 120
    } else if (selectedDifficulty.value === 'medium') {
      return 60
    } else {
      return 30
    }
  })

  const difficultyselected = computed(() => {
    if (selectedDifficulty.value === 'easy') {
      return '--easy-difficulty'
    } else if (selectedDifficulty.value === 'medium') {
      return '--medium-difficulty'
    } else {
      return '--difficult-difficulty'
    }
  })

  return {
    selectedDifficulty,
    selectedMode,
    testDuration,
    difficultyselected,
  }
}
