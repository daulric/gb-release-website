'use client'

type ReleaseType = 'gradebook' | 'manager'

type ReleaseTypeSelectorProps = {
  value: ReleaseType
  onChange: (value: ReleaseType) => void
}

const releaseTypes: { value: ReleaseType; label: string }[] = [
  { value: 'gradebook', label: 'Gradebook app' },
  { value: 'manager', label: 'Gradebook Manager' },
]

export function ReleaseTypeSelector({ value, onChange }: ReleaseTypeSelectorProps) {
  return (
    <div
      aria-label="Release type"
      className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[#dedede] bg-white p-1"
      role="group"
    >
      {releaseTypes.map((releaseType) => {
        const isActive = value === releaseType.value

        return (
          <button
            key={releaseType.value}
            aria-pressed={isActive}
            className={`rounded-lg px-3 py-2 text-xs font-medium transition ${isActive ? 'bg-[#111111] text-white' : 'text-[#626775] hover:bg-[#f3f3f3]'}`}
            onClick={() => onChange(releaseType.value)}
            type="button"
          >
            {releaseType.label}
          </button>
        )
      })}
    </div>
  )
}
