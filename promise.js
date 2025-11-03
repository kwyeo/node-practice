/* 예제 1 */
// 주어진 함수 (90% 확률로 실패)
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.9) {
        resolve("데이터 성공!");
      } else {
        reject(new Error("실패!"));
      }
    }, 500);
  });
}

// TODO: 여기에 retryFetch 함수를 작성하세요
async function retryFetch(maxRetries = 3) {
  for(let tries=0; tries<maxRetries; tries++){
    
  }
}

// 테스트
retryFetch()
  .then((data) => console.log("최종 성공:", data))
  .catch((error) => console.log("최종 실패:", error.message));

// /* 예제 2 */
// function downloadFile(fileName) {
//   return new Promise((resolve, reject) => {
//     const time = Math.random() * 2000;
//     const success = Math.random() > 0.3;

//     setTimeout(() => {
//       if (success) {
//         resolve(`${fileName} 다운로드 완료 (${Math.round(time)}ms)`);
//       } else {
//         reject(`${fileName} 다운로드 실패`);
//       }
//     }, time);
//   });
// }

// const files = ["image.jpg", "video.mp4", "document.pdf"];

// // TODO:
// // 1. 모든 파일 다운로드 시도
// // 2. 성공한 파일과 실패한 파일 개수 출력
// // 3. 성공한 파일 이름만 배열로 출력
// // 예상 출력:
// // 성공: 2개
// // 실패: 1개
// // 성공한 파일: ['image.jpg', 'document.pdf']

// /* 예제 3 */
// function server(name, failRate, delay) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() > failRate) {
//         console.log(`${name} 성공`);
//         resolve({ server: name, data: `${name} 데이터` });
//       } else {
//         console.log(`${name} 실패`);
//         reject(new Error(`${name} 오류`));
//       }
//     }, delay);
//   });
// }

// // TODO:
// // 1. 3개 서버에 동시 요청 (메인, 백업1, 백업2)
// // 2. 가장 먼저 성공하는 서버 데이터 사용
// // 3. 모두 실패하면 "모든 서버 실패" 출력
// // 4. 어떤 서버가 응답했는지 출력


// /* 예제 4 */
// function callAPI(name, delay) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ server: name, data: `${name}의 데이터`, delay });
//     }, delay);
//   });
// }

// // TODO:
// // 1. 3개 서버에 동시에 요청
// // 2. 가장 빠른 응답 사용
// // 3. 어느 서버가 몇 ms 만에 응답했는지 출력
// // 예상 출력: "서버B가 500ms 만에 응답했습니다"


// /* 예제 5 */
// function slowAPI(name, delay) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(`${name} 완료`);
//     }, delay);
//   });
// }

// // TODO:
// // 1. 3개 API를 호출 (각각 1초, 2초, 3초 소요)
// // 2. 하지만 2.5초 타임아웃 설정
// // 3. 2.5초 안에 완료된 것 중 가장 빠른 것 사용
// // 4. 모두 타임아웃되면 "모두 타임아웃" 출력
// // 힌트: Promise.race()와 Promise.any() 둘 다 사용

