const delayedResponse = (value) => {
    return(req, res) => {
        setTimeout(() => {
            res.json({data: value})
        }, 5000)
    }
}



export const api1 = delayedResponse(10)
export const api2 = delayedResponse(20)
export const api3 = delayedResponse(30)
export const api4 = delayedResponse(40)
export const api5 = delayedResponse(50)