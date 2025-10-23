export enum TodoPriority {
    Low = 0,
    Medium = 1,
    High = 2,
    Urgent = 3
}

export const TodoPriorityLabels: { [key: number]: string } = {
    [TodoPriority.Low]: 'Low',
    [TodoPriority.Medium]: 'Medium',
    [TodoPriority.High]: 'High',
    [TodoPriority.Urgent]: 'Urgent'
};

