
import express from 'express'
import cors from 'cors'
import fs from 'fs'

const app = express()

// cors 설정
app.use(cors())

// ejs 설정 - 기본 경로는 views 폴더
app.set('view engine', 'ejs')   // 템플릿 엔진을 ejs로 설정

// json 파일 로드
const jsonFile = fs.readFileSync('./userList.json', 'utf-8')
const jsonData = JSON.parse(jsonFile)

// 도입 페이지
app.get('/', (req, res) => {
  res.render('index')  // 엔진을 ejs로 설정했기 때문에 파일명만 작성
})

// setTimeout, setInterval API
app.get('/user/:name', (req, res) => {
    const user = jsonData.users.find(u => u.name === req.params.name)
    res.json(user)
})

// Promise, Async-Await API
app.get('/users/odd', (req, res) => {
    const user = jsonData.users.filter(u => u.id % 2 != 0)
    res.json(user)
})

// port
app.listen(3000)