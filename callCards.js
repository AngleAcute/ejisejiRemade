const grid = document.getElementById("imageGrid")

const setId = window.location.search.substring(4);


async function callCards(){
	data = await fetch("https://api.carddex.dev/v1/sets/" + setId + "/cards", {
	  headers: {"X-Api-Key": "pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76", Authorization: "Bearer pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76"}
	})
	const cardsJson = await data.json()
 	const cardsArray = cardsJson.data
 	cardsArray.forEach((currentCard, i)=>{
 		const newCard = document.createElement("img")
 		newCard.src = currentCard.image_url
 		newCard.classList.add("card")
 		newCard.title = currentCard.artist
 		grid.appendChild(newCard)
 	})
}

callCards()

// async function cardsInPack(pickedPackId) {
// 	let data = null
// 	data = await fetch("https://api.carddex.dev/v1/sets/" + pickedPackId + "/cards", {
// 	  headers: {"X-Api-Key": "pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76", Authorization: "Bearer pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76"}
// 	})
// 	pokeInfo = await data.json()
//     console.log(await pokeInfo)
// 	pokePack = pokeInfo.data
// 	console.log(pokePack)
// 	pokePack.forEach((pokeCard, i)=>{
//     	console.log(pokeCard)
//     	console.log("card" + i)
//     	const newCardImg = document.createElement("img");
//     	newCardImg.src = pokeCard.image_url
//     	newCardImg.classList.add("card")
// 		// document.getElementById("card" + i).src = pokeCard.image_url
// 		document.getElementById("cardSection").appendChild(newCardImg);
// 	})
// }


// // LOOKS FOR ID IN OBJECT, COPY ANYWHERE
// function filterById(jsonObject, id) {return jsonObject.filter((jsonObject)=>{return(jsonObject['id'] == id);})[0];}
// // filterById(OBJECT, ID);



// // async function callCard(pickedPackId) {
// // 	let data = null
// // 	data = await fetch("https://api.carddex.dev/v1/sets", {
// // 	  headers: {"X-Api-Key": "pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76", Authorization: "Bearer pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76"}
// // 	})
// // 	pokeInfo = await data.json()
// //     console.log(await pokeInfo)
// // 	pokePack = filterById(pokeInfo.data, pickedPackId);
// // 	console.log(pokePack)
// // 	document.getElementById("packLogo").src = pokePack.logo_url
// // 	document.getElementById("packIcon").src = pokePack.symbol_url
// // }

