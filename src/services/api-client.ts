import axios from 'axios'

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params :{
        key:'be8ddb32a7334c0bb994b6e3a25b1ad0'
    }
})