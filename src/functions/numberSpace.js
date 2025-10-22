export const numberSpace = (number)=>{
    number = String(number)
    let newN = ""
    let count = 0
    for(let i=number.length-1; i>=0; i--){
      count++
      newN+=number[i]
      if(count%3==0){
        newN+=" "
      }

    }
    return newN.split("").reverse().join("")
  }