const grid = document.getElementById("imageGrid")

async function callSet() {
	const data = await fetch("https://api.carddex.dev/v1/sets", {
 	  headers: {"X-Api-Key": "pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76", Authorization: "Bearer pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76"}
 	})
 	const setsJson = await data.json()
 	const setsArray = setsJson.data
 	setsArray.forEach((packId, i)=>{
 		if (packId.logo_url != null) {
 			const newSet = document.createElement("a")
 			const newSetImg = document.createElement("img")
 			newSetImg.src = packId.logo_url
 			grid.appendChild(newSet)
 			newSet.appendChild(newSetImg)
 			newSet.classList.add("set")
 			newSet.href = "set.html?id=" + packId.id
 		}
 	})
}

callSet()



// async function callCard() {
// 	let data = null
// 	data = await fetch("https://api.carddex.dev/v1/sets", {
// 	  headers: {"X-Api-Key": "pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76", Authorization: "Bearer pk_live_cee1c66c08159f5792566ef7f2516c7a1d4445ad7e5c7ced90706dcb23e9db76"}
// 	})
// 	pokeInfo = await data.json()
//     console.log(await pokeInfo)
//     pokeArray = pokeInfo.data
//     pokeArray.forEach((packId, i)=>{
//     	if (packId.logo_url != null) {
// 	    	const newPack = document.createElement("a")
// 	    	const newPackImg = document.createElement("img")
// 	    	console.log(packId)
// 	    	console.log("pack" + i)
// 			newPackImg.src = packId.logo_url
// 			document.getElementById("packSection").appendChild(newPack)
// 			newPack.appendChild(newPackImg)
// 			newPack.classList.add("pack")
// 			newPackImg.classList.add("packImg")
// 			newPack.href = "packOpen.html?id=" + packId.id
// 		}
// 	});
// }

// callCard()