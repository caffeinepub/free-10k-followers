import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    username: string;
    tasksCompleted: bigint;
    followers: bigint;
}
export interface backendInterface {
    completeTask(username: string, taskIndex: bigint): Promise<void>;
    getLeaderboard(): Promise<Array<UserProfile>>;
    getProfile(username: string): Promise<UserProfile>;
    register(username: string): Promise<void>;
}
