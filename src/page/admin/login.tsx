import { useState, useEffect } from 'react'
import './login.css'


type 사람 = {
  name?: string,
  age?: number,
  id: string,
  password: string,
  children?: []
}
export const k = 1

function login(){
    const [사람, set사람] = useState<사람>({id: '', password: ''})

    useEffect(() => {
        console.log(사람)
    }, [사람])
    
    function akb(e: React.ChangeEvent<HTMLInputElement>){
        set사람({...사람, id: e.target.value})
    }

  return (
    <>
      <div>
        <input type="text" placeholder='아이디를 입력해주세요' 
            onChange={async (abcdd) => {
                console.log(abcdd)
                console.log(typeof abcdd)
                set사람({...사람, id: abcdd.target.value})}
            }
            />
      </div>
      <div>
        <input type="password" placeholder='비밀번호를 입력해주세요' onChange={(e) => set사람({...사람, password: e.target.value})}/>
      </div>
      <input type="button" value="로그인" onClick={() => {
        console.log(사람)
      }}/>
    </>
  )
}

export default login