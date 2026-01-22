const http = require('http')

const app = require('./app')
// const { normalize } = require('path')

const normalizePort = val=>{
    const port = parseInt(val,10)
    if(isNaN(port)){
        return val
    }
    if(port>=0){
        return port
    }
    return false
}



const port =normalizePort(process.env.PORT || 3000)

const  errorHadler = error=>{
    if(error.sysall !=='listen'){
        throw error
    }
    const adress = server.address()
    const bind = typeof adress === 'string'?'pipe'+adress:'port'+port;
    switch(error.code){
        case 'EACCES':
            console.error(bind+'require eleveted privileges')
            process.exit(1);
            break;
        case 'EADDRINUSE':
            console.error(bin+'is already in use')
            process.exit(1)
            break
            default:
                throw error;    

    }
}

const server = http.createServer(app)
server.on('error',errorHadler)
server.on('listening', ()=>{
    const address = server.address();
    const bind = typeof address === 'string'?'pipe'+adress:'port'+port;
    console.log('Listening on '+bind)
})

server.listen(port) 