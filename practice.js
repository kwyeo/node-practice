/*
import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000)
*/

const express = require('express')
const app = express()
const port = 3000

// cors 설정
var cors = require('cors')
app.use(cors())

// http메소드  라우팅  콜백함수
app.get('/', (req, res) => {
  res.send('Hello World!')
})
// get : 주소창
// post : 주소창x
// 콜백함수 : 함수(끝나고 실행할 함수)
/* setTimeout(()=>{}, 1000)
               콜백    초
*/

/*
app.get('/dog', (req, res) => {
    res.send('<h1>강아지</h1>')
})

app.get('/cat', (req, res) => {
    res.json({'sound' : '야옹'})
})

// 파라미터로 요청 받는 형식
app.get('/user/:id', (req, res) => {
    // const q = req.params
    // console.log(q)
    // http://localhost:3000/user/kyungwon   ->   { id: 'kyungwon' }

    const q = req.query
    console.log(q)
    // http://localhost:3000/user/kyungwon?q=won&name=yeo&age=29
    // { q: 'won', name: 'yeo', age: '29' }

    //res.json({'userid' : q.id})
    res.json({'userid' : q.name})
})
*/

// 실습 : 동물 소리 api 서버
app.get('/sound/:name', (req, res) => {
    const { name } = req.params
    console.log(name)
    if(name == 'dog'){
        res.json({'sound' : '멍멍'})
    } else if(name == 'cat'){
        res.json({'sound' : '야옹'})
    } else if(name == 'pig'){
        res.json({'sound' : '꿀꿀'})
    } else{
        res.json({'sound' : '알수없음'})
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})