//your JS code here. If required.
const input = document.getElementById('ip');
const btn = document.getElementById('btn');
const output = document.getElementById('output');

function intialPromise(){
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(Number(input.value))
		},2000)
	})
}
function secondPromise(n){
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(n * 2)
		},2000)
	})
}
function thirdPromise(n){
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(n - 3)
		},1000)
	})
}
function forthPromise(n){
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(n/2)
		},1000)
	})
}
function fifthPromise(n){
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(n + 10)
		},1000)
	})
}
btn.addEventListener('click', () => {
	intialPromise()
.then(data => {
	output.textContent = `Result: ${data}`;
	return fifthPromise(data)
})
.then(data => {
	output.textContent = `Result: ${data}`;
	return secondPromise(data)
})
.then(data => {
	output.textContent = `Result: ${data}`;
	return thirdPromise(data)
})
.then(data => {
	output.textContent = `Result: ${data}`;
	return forthPromise(data)
})
.then(data => {
	output.textContent = `Result: ${data}`;
	return fifthPromise(data)
})
.then(data => {
	output.textContent = `Final Result: ${data}`
})
})

