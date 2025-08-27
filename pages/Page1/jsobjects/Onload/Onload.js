export default {
	async main () {
		const usersData = await GetUsers.run();
		const activeRecord = usersData[0];
		const activeCountry = activeRecord.country;
	
		const resp = await GetQtyByCountry.run({
			country: activeCountry
		})
		return resp;
}