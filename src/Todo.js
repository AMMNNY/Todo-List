import TodoList from './TodoList';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MyContext from "./context/context"
import { useState,useContext,useEffect,useMemo } from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { v4 as uuidv4 } from 'uuid';
export default function TodoDesign() {
    const [storage,setStorage]=useState("all")
    const [data, setData] = useState("")
    const { todos, setTodos } = useContext(MyContext);
    const completedTodos = useMemo(() => {
        return todos.filter((t) => {
            return t.complete
        })
        
    },[todos]);
    const notcompletedTodos = useMemo(() => {
        return todos.filter((t) => {
        return !t.complete
        })
        
    }, [todos])
    let todosRender = todos
    if (storage =="done") {
        todosRender = completedTodos
    }else if (storage =="not-done") {
        todosRender = notcompletedTodos
    } else {
        todosRender = todos
    }
    const tododis = todosRender.map((todo) => {
        return  <TodoList  key={todo.id} todo={todo} />
    })
    function handleChange(e) {
        setStorage(e.target.value)
    }
    function AddData() {
        const copyData={
                title: data,
                complete: false,
                dis: "this is your todo",
                id: uuidv4()
        }
        const contaner = [...todos, copyData]; 
        setTodos(contaner)
        localStorage.setItem("todoo",JSON.stringify(contaner))
    }
    useEffect(() => {
        const get = JSON.parse(localStorage.getItem("todoo"))
        setTodos(get)
    },
        [])
    return (
        
        <div
        style={{
            height: "100vh",
            backgroundColor: "black",
            display: "flex",
            justifyContent: "center",
            alignItems:"center",
        }}
        >

        <Paper
            elevation={3}
            sx={{
            padding: 4,
            borderRadius: 3,
            // width: 400,
            textAlign: 'center',width:"35%"
            }}
            >
            <h1>مهامي</h1>
                <ToggleButtonGroup 
                    sx={{ display: "flex"
                    , alignItems: "center"
                    , justifyContent: "center"
                    , marginBottom: "20px"}}
                    color="primary"
                    value={storage}
                    exclusive
                    onChange={handleChange}
                    aria-label="Platform"
                    >
                    <ToggleButton value="done">منجز</ToggleButton>
                    <ToggleButton value="not-done"> غير منجز</ToggleButton>
                    <ToggleButton value="all">الكل</ToggleButton>
                    </ToggleButtonGroup>
                <div>{tododis }</div>
        <div style={{display:"flex",justifyContent:"space-between",width:"100%" }}>
            <Button disabled={data.length === 0 } onClick={()=>{AddData()}} variant="outlined" style={{width:"25%",height:"55px",background:"#fcba03"}}><h3 style={{color:"white"}}>أضافة</h3></Button>
            <TextField  value={data} onChange={(p)=>{setData(p.target.value)}} style={{width:"70%"}}
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                fullWidth
            />
                </div>
        </Paper>
        </div>
    );
}
