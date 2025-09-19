function convertDollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    result.innerHTML = dollar*55;
    
    if(dollar==""){
        result.innerHTML = "Enter Data";
        return false;  
     }
     else if(isNaN(dollar)){
        result.innerHTML = "Enter number not text";    
        
        }else if(dollar<0){
            
            result.innerHTML = "Enter a positive number";
            return false;
        }
            else if(dollar==0){
                result.innerHTML ="Enter a number that's not a 0"
                return false;
            }
            else{
                result.innerHTML = dollar*55 + " " +  "L.E"
                return false;   
            }
        }
    