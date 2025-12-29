import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_SECRET_DEFAULT_KEY
);

export const getAllUsers = async () => {
  const { data, error } = await supabase.from("users").select();
  return data;
};

export const checkUser = async (username,password) => {
  const { data, error } = await supabase
    .from("users")
    .select()
    .eq("username", username);
  if (data.length === 0) {
    return `user not found !`
  } else {
    if(data[0].password !== password){
        return `wrong password!`
    }else{

        return `userFound!`
    }
  }
};

export  const getAllProduct = async() =>{
      const { data, error } = await supabase.from("product").select();
  return data;
}
















































































































// dotenv.config();

// const app = express();
// const port = process.env.PORT || 3000;

// const supabase1 = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// app.use(express.json());

// const validateUser = async (username, password) => {
//     const { data, error } = await supabase
//         .from('users')
//         .select('*')
//         .eq('username', username)
//         .eq('password', password)
//         .single();

//     return { isValid: !!data, error };
// };

// app.post('/login', async (req, res) => {
//     const { username, password } = req.body;

//     if (!username || !password) {
//         return res.status(400).send("Please provide username and password");
//     }

//     const { isValid } = await validateUser(username, password);

//     if (isValid) {
//         res.send(" Login successful");
//     } else {
//         res.status(401).send(" Wrong username or password");
//     }
// });

// app.get('/products', async (req, res) => {
//     const { username, password } = req.body;

//     const { isValid } = await validateUser(username, password);

//     if (!isValid) {
//         return res.status(401).send("Unauthorized");
//     }

//     const { data: products, error } = await supabase
//         .from('products')
//         .select('*');

//     if (error) {
//         return res.status(500).json({ error: error.message });
//     }

//     res.json(products);
// });

// app.listen(port, () => {
//     console.log(` Server is running on http://localhost:${port}`);
// });
