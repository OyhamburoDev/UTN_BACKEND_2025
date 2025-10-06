// import ChannelMessages from "../models/ChannelMessage.model";

// class ChannelMessageRepository {
//   // crear un mensaje nuevo
//   static async createChannelMessage(channel, sender, content) {
//     await ChannelMessages.insertOne({
//       channel: channel,
//       sender: sender,
//       content: content,
//     });
//     return true;
//   }

//   // traer todos los mensajes
//   static async getAll() {
//     const channelmessages = await ChannelMessages.find();
//     return channelmessages;
//   }

//   // traer un mensaje por id
//   static async getById(messaje_id) {
//     const message_found = await ChannelMessages.findById(messaje_id);
//     return message_found;
//   }

//   // Eliminar un mensaje por id
//   static async deleteById(mensaje_id) {
//     await ChannelMessages.findByIdAndDelete(mensaje_id);
//     return true;
//   }

//   // Actualizar un mensaje por id
//   static async updatedMessaje(mensaje_id, new_values) {
//     const messaje_updated = ChannelMessages.findByIdAndUpdate(
//       mensaje_id,
//       new_values,
//       { new: true }
//     );

//     return messaje_updated;
//   }
// }

// export default ChannelMessageRepository;
