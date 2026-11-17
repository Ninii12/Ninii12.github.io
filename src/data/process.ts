export type ProcessStage = {
  index: string
  title: string
  description: string
  output: string
}

export const processStages: ProcessStage[] = [
  {
    index: '01',
    title: 'Discover',
    description:
      'Start with the brand, the category and the real goal. Separate what is known from what is assumed.',
    output: 'Brand notes + open questions',
  },
  {
    index: '02',
    title: 'Understand',
    description:
      'Research the people the content is for — their interests, behaviours and needs — and turn that into working audience hypotheses.',
    output: 'Audience hypotheses',
  },
  {
    index: '03',
    title: 'Define',
    description:
      'Turn the research into a clear position: what the brand stands for, what it should say, and which content pillars carry it.',
    output: 'Positioning + content pillars',
  },
  {
    index: '04',
    title: 'Plan',
    description:
      'Shape themes, formats, cadence and channel roles into a content plan where every idea has a job.',
    output: 'Content plan',
  },
  {
    index: '05',
    title: 'Create',
    description:
      'Develop the visual direction, captions and campaign concepts, keeping the voice consistent across formats.',
    output: 'Concepts + drafts',
  },
  {
    index: '06',
    title: 'Refine',
    description:
      'Review performance signals and feedback, then decide what to keep, change or test next.',
    output: 'Review notes + next tests',
  },
]
