export default {
	fetchUsers (){
		try{
		GetUsers.run();
		GetSumOfTotalRecords.run();
		} catch (e){
			showAlert(e.message, "error")
		}		
	},
	
	fetchUsersByCountry (){
	//GetUsers.run();
	{{GetQtyByCountry.data.map(p => ({ x: p.country, y: p.quantity }))}}
	}
}