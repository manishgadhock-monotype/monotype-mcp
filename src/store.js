import { randomUUID } from "crypto";

export class DataStore {
  constructor() {
    this.profiles = new Map();
    this.teams = new Map();
    this.roles = new Map();
  }

  createProfile(name, email = null) {
    const id = randomUUID();
    const profile = {
      id,
      name,
      email,
      roles: [],
      teams: [],
      createdAt: new Date().toISOString(),
    };
    this.profiles.set(id, profile);
    return profile;
  }

  createTeam(name, description = null) {
    const id = randomUUID();
    const team = {
      id,
      name,
      description,
      createdAt: new Date().toISOString(),
    };
    this.teams.set(id, team);
    return team;
  }

  createRole(name, description = null) {
    const id = randomUUID();
    const role = {
      id,
      name,
      description,
      createdAt: new Date().toISOString(),
    };
    this.roles.set(id, role);
    return role;
  }

  getProfile(profileId) {
    const profile = this.profiles.get(profileId);
    if (!profile) {
      return null;
    }

    // Enrich profile with full role and team details
    const enrichedProfile = {
      ...profile,
      roles: profile.roles.map((roleId) => {
        const role = this.roles.get(roleId);
        return role || { id: roleId, error: "Role not found" };
      }),
      teams: profile.teams.map((teamId) => {
        const team = this.teams.get(teamId);
        return team || { id: teamId, error: "Team not found" };
      }),
    };

    return enrichedProfile;
  }

  assignRoleToProfile(profileId, roleId) {
    const profile = this.profiles.get(profileId);
    if (!profile) {
      return {
        success: false,
        error: `Profile with ID ${profileId} not found`,
      };
    }

    const role = this.roles.get(roleId);
    if (!role) {
      return {
        success: false,
        error: `Role with ID ${roleId} not found`,
      };
    }

    if (!profile.roles.includes(roleId)) {
      profile.roles.push(roleId);
    }

    return {
      success: true,
      profile: this.getProfile(profileId),
    };
  }

  assignTeamToProfile(profileId, teamId) {
    const profile = this.profiles.get(profileId);
    if (!profile) {
      return {
        success: false,
        error: `Profile with ID ${profileId} not found`,
      };
    }

    const team = this.teams.get(teamId);
    if (!team) {
      return {
        success: false,
        error: `Team with ID ${teamId} not found`,
      };
    }

    if (!profile.teams.includes(teamId)) {
      profile.teams.push(teamId);
    }

    return {
      success: true,
      profile: this.getProfile(profileId),
    };
  }

  // Utility methods for debugging/testing
  getAllProfiles() {
    return Array.from(this.profiles.values());
  }

  getAllTeams() {
    return Array.from(this.teams.values());
  }

  getAllRoles() {
    return Array.from(this.roles.values());
  }
}

