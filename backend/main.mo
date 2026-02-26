import List "mo:core/List";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type UserProfile = {
    username : Text;
    followers : Nat;
    tasksCompleted : Nat;
  };

  module UserProfile {
    public func compareByFollowers(a : UserProfile, b : UserProfile) : Order.Order {
      switch (Nat.compare(b.followers, a.followers)) {
        case (#equal) { Text.compare(a.username, b.username) };
        case (order) { order };
      };
    };
  };

  type Task = {
    name : Text;
    followersReward : Nat;
  };

  let taskList = List.fromArray<Task>([
    { name = "Share a photo"; followersReward = 10 },
    { name = "Comment on a post"; followersReward = 5 },
    { name = "Join a challenge"; followersReward = 20 },
  ]);

  let fastTrackTaskList = List.fromArray<Task>([
    { name = "Host a contest"; followersReward = 300 },
    { name = "Create a viral video"; followersReward = 500 },
    { name = "Engage in influencer collaboration"; followersReward = 250 },
  ]);

  let profiles = Map.empty<Text, UserProfile>();

  let followerGoal = 15_000;
  let fastTrackGoal = 5_000;

  public shared ({ caller }) func register(username : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can register");
    };
    if (profiles.containsKey(username)) { Runtime.trap("Username already exists") };
    let profile : UserProfile = {
      username;
      followers = 0;
      tasksCompleted = 0;
    };
    profiles.add(username, profile);
  };

  public query ({ caller }) func getProfile(username : Text) : async UserProfile {
    switch (profiles.get(username)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
  };

  public shared ({ caller }) func completeTask(username : Text, taskIndex : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can complete tasks");
    };
    if (taskIndex >= taskList.size()) {
      Runtime.trap("Task index out of range");
    };

    switch (profiles.get(username)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) {
        let task = taskList.at(taskIndex);
        let updatedProfile : UserProfile = {
          username = profile.username;
          followers = profile.followers + task.followersReward;
          tasksCompleted = profile.tasksCompleted + 1;
        };
        profiles.add(username, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func completeFastTrackTask(username : Text, taskIndex : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can complete fast track tasks");
    };
    if (taskIndex >= fastTrackTaskList.size()) {
      Runtime.trap("Fast Track task index out of range");
    };

    switch (profiles.get(username)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) {
        let task = fastTrackTaskList.at(taskIndex);
        let updatedProfile : UserProfile = {
          username = profile.username;
          followers = profile.followers + task.followersReward;
          tasksCompleted = profile.tasksCompleted + 1;
        };
        profiles.add(username, updatedProfile);
      };
    };
  };

  public query ({ caller }) func getLeaderboard() : async [UserProfile] {
    profiles.values().toArray().sort(UserProfile.compareByFollowers);
  };

  public query ({ caller }) func getFollowerGoal() : async Nat {
    followerGoal;
  };

  public query ({ caller }) func getFastTrackTasks() : async [Task] {
    fastTrackTaskList.toArray();
  };

  public query ({ caller }) func getFastTrackGoal() : async Nat {
    fastTrackGoal;
  };
};
