import { useState, useEffect } from 'react'
import './login.css'


type 로그인 = {
  id: string,
  password: string,
}
export const k = 1

function login(){
  const [로그인정보, set로그인정보] = useState<로그인>({id: '', password: ''})

  return (
    <>
      <div>
        <input type="text" placeholder='아이디를 입력해주세요' 
            onChange={(e) => {
                set로그인정보({...로그인정보, id: e.target.value})
            }}
            />
      </div>
      <div>
        <input type="password" placeholder='비밀번호를 입력해주세요' onChange={(e) => set로그인정보({...로그인정보, password: e.target.value})}/>
      </div>
      <input type="button" value="로그인" onClick={() => {
        new Promise((resolve, reject) => {
          if(!로그인정보.id || !로그인정보.password){
            reject('아이디와 비밀번호를 입력해주세요')
          }
          resolve(로그인정보)
        }).then((res) => {
          console.log(res)
        }).catch((err) => {
          console.log(err)
        })
      }}/>

      <br/>
      <br/>
      <input type="button" value="뒤로가기" onClick={() => {
        window.history.back()
      }}/>
    </>
  )
}

export default login