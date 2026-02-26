import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Task {
    name: string;
    followersReward: bigint;
}
export interface UserProfile {
    username: string;
    tasksCompleted: bigint;
    followers: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    completeFastTrackTask(username: string, taskIndex: bigint): Promise<void>;
    completeTask(username: string, taskIndex: bigint): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    getFastTrackGoal(): Promise<bigint>;
    getFastTrackTasks(): Promise<Array<Task>>;
    getFollowerGoal(): Promise<bigint>;
    getLeaderboard(): Promise<Array<UserProfile>>;
    getProfile(username: string): Promise<UserProfile>;
    isCallerAdmin(): Promise<boolean>;
    register(username: string): Promise<void>;
}
