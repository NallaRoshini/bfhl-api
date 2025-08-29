const express=require('express');
const app=express();
const PORT= process.env.PORT || 3000;

app.use(express.json());

app.post("/bfhl",(req,res)=>{
    try{
        function isAlphabet(str){
            // Check if all characters in the string are letters
            for(let i = 0; i < str.length; i++){
                const code = str.charCodeAt(i);
                if(!((code >= 65 && code <= 90) || (code >= 97 && code <= 122))){
                    return false; // contains non-letter
                }
            }
            return true; // all letters
        }
        data=req.body.data || [];
        let odd_numbers=[];
        let even_numbers=[];
        let sum=0;
        let alphabets=[];
        let special_characters=[];
        let concat_letters='';

        data.forEach(ele => {
            if(!isNaN(ele)){// checking if number or not
                const num=Number(ele);
                sum+=num;
                if(num%2===0)
                    even_numbers.push(num.toString());
                else
                    odd_numbers.push(num.toString());
            }else if(isAlphabet(ele)){// checking if alphabet or not A-Z or a-z
                alphabets.push(ele.toUpperCase());
                concat_letters+=ele;
            }else{
                special_characters.push(ele);
            }
        });

        // reversing concat letters with alternate capitilizing
        let letters=[];
        letters=concat_letters.split('');
        letters=letters.reverse();

        let concat_string='';
        letters.forEach((char,ind)=>{
            if(ind%2===0){
                concat_string+=char.toUpperCase();
            }else{
                concat_string+=char.toLowerCase();
            }
        });

        const response={
            is_success:true,
            user_id:'nalla_roshini_05012005',
            email:'nallaroshini2005@gmail.com',
            roll_number:'22BCE7766',
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum:sum.toString(),
            concat_string
        }
        res.status(200).json(response);

    }catch(error){
        res.status(500).json({is_success:false,error:error.message})
    }
});

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});