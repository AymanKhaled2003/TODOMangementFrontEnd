export enum TodoStatus {
    Pending = 0,
    InProgress = 1,
    Completed = 2
}

export const TodoStatusLabels: { [key: number]: string } = {
    [TodoStatus.Pending]: 'Pending',
    [TodoStatus.InProgress]: 'In Progress',
    [TodoStatus.Completed]: 'Completed'
};

