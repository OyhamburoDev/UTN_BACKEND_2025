// import Members from "../models/WorkspaceMembers.model.js";

// class WorkspaceMemberRepository {
//   static async createworkspaceMember(id_workspace, id_user, role) {
//     await Members.insertOne({
//       id_workspace: id_workspace,
//       id_user: id_user,
//       role: role,
//     });
//     return true;
//   }

//   static async getAll() {
//     const members = await Members.find();
//     return members;
//   }

//   static async getById(member_id) {
//     const member_found = await Members.findById(member_id);
//     return member_found;
//   }

//   static async deleteById(member_id) {
//     await Members.findByIdAndDelete(member_id);
//     return true;
//   }

//   static async updateById(member_id, new_values) {
//     const workspaceMember_update = await Members.findByIdAndUpdate(
//       member_id,
//       new_values,
//       { new: true }
//     );
//     return workspaceMember_update;
//   }
// }

// export default WorkspaceMemberRepository;
