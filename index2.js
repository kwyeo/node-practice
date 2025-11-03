
import express from 'express'
import cors from 'cors'

const app = express()

// cors 설정
app.use(cors())

// ejs 설정 - 기본 경로는 views 폴더
app.set('view engine', 'ejs')   // 템플릿 엔진을 ejs로 설정

// 도입 페이지
app.get('/', (req, res) => {
  res.render('index2')  // 엔진을 ejs로 설정했기 때문에 파일명만 작성
})

// port
app.listen(3000)