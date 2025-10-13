const { testServer } = require('../../config.json');
const getLocalCommands = require('../../utils/getLocalCommands');

module.exports = async (client) => {
    try {
        const localCommands = getLocalCommands();

        // Filter out commands marked for deletion
        const activeCommands = localCommands
            .filter(cmd => !cmd.deleted)
            .map(({ name, description, options }) => ({
                name,
                description,
                options,
            }));

        if (testServer) {
            // 🔹 Guild-specific (for testing)
            const guild = await client.guilds.fetch(testServer);
            await guild.commands.set(activeCommands);
            console.log(`✅ Synced ${activeCommands.length} guild (/) commands for ${guild.name}`);
        } else {
            // 🔹 Global commands
            await client.application.commands.set(activeCommands);
            console.log(`✅ Synced ${activeCommands.length} global (/) commands.`);
        }
    } catch (error) {
        console.error('❌ Error syncing commands:', error);
    }
};
