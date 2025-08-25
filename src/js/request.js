import loaderToggle from "./loader";


// export const request = async (resource) => {
//     const req = await fetch(resource)
//     const data = await req.json()
//     return data
// }

const request = async (resource) => {
    loaderToggle(true)

    const req = await fetch(resource)
    console.log(req);
    if (!req.ok) {
        loaderToggle(false)
        throw new Error("something went wrong :(")
    }
    const data = await req.json()

    loaderToggle(false)
    
    return data
}

export default request