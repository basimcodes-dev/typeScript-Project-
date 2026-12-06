


export function GetStorageData<T>(key:string , defalutValue:T):T {
  const data = localStorage.getItem(key)
  if (!data) return defalutValue 
    try {
        return JSON.parse(data) as T 
    } catch {
        return defalutValue
    }
  
}

export function SetStorageData<T>(key:string , data :T) :void{
 localStorage.setItem(key , JSON.stringify(data))
}

