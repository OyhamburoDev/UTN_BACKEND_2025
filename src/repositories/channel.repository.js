// import Channels from "../models/Channel.model.js";

// class ChannelRepository {
//   // Crear un nuevo canal
//   static async createChannel(name, workspace) {
//     await Channels.insertOne({
//       name: name,
//       workspace: workspace,
//     });
//     return true;
//   }

//   //traer todos los canales
//   static async getAll() {
//     const Allchannels = await Channels.find();
//     return Allchannels;
//   }

//   // traer un canal por id
//   static async getById(channel_id) {
//     const channel_found = await Channels.findById(channel_id);
//     return channel_found;
//   }

//   // eliminar un canal por id
//   static async deleteById(channel_id) {
//     await Channels.findByIdAndDelete(channel_id);
//     return true;
//   }

//   // actualizar un canal por id
//   static async updateChannelById(channel_id, new_values) {
//     new_values.modifield_at = Date.now;

//     const channel_update = await Channels.findByIdAndUpdate(
//       channel_id,
//       new_values,
//       {
//         new: true,
//       }
//     );
//     return channel_update;
//   }
// }

// export default ChannelRepository;
