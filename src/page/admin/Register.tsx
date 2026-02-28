import { useState, useEffect } from 'react'
import './login.css'


type 가입정보 = {
  name: string,
  age: number,
  id: string,
  password: string,
}

function Register(){
  const [회원정보, set회원정보] = useState<가입정보>({name: '', age: 0, id: '', password: ''})

  return (
    <>
      <form>
        <div>
          <input type="text" placeholder='이름을 입력해주세요' 
              onChange={(e) => {
                  set회원정보({...회원정보, name: e.target.value})
              }}
              />
        </div>
        <div>
          <input type="number" required placeholder='나이를 입력해주세요' onChange={(e) => set회원정보({...회원정보, age: parseInt(e.target.value)})}/>
        </div>
        <div>
                  <input type="text" required placeholder='아이디를 입력해주세요' onChange={(e) => set회원정보({...회원정보, id: e.target.value})}/>
        </div>
        <div>
          <input type="password" placeholder='비밀번호를 입력해주세요' onChange={(e) => set회원정보({...회원정보, password: e.target.value})}/>
        </div>
        <input type="submit" value="가입하기" onClick={(e) => {
          e.preventDefault()
          console.log(회원정보)
        }}/>

        <br/>
        <br/>
        <input type="button" value="뒤로가기" onClick={() => {
          window.history.back()
        }}/>
      </form>
    </>
  )
}

export default Register