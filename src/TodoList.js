import Card from '@mui/material/Card';
import { useState, useContext } from 'react';
import MyContext from "./context/context"
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
export default function ({ todo }) {
    const {todos,setTodos} = useContext(MyContext);
    const [show, setShow] = useState(false)
    const [showDelete, setShowDelete] = useState(false)
    const [data, setData] = useState("");

    function editer(select) {
        if (show === false) {
            setShow(true)
        } else {
            {
                const copy = todos.map((to) => {
                    if(select === to.id){
                    return {
                    title: data,
                    complete: false,
                    dis: "",
                    id: select
                        }
                    }
                    else {
                        return to;
                    }
                })
                console.log(data)
                setTodos(copy) 
                localStorage.setItem("todoo",JSON.stringify(copy))
            }
            setShow(false)
        }
    }
    function deleter(select) {
        if (showDelete === false) {
            setShowDelete(true)
        } else {
            const copy = todos.filter((to)=>{
                if (select !==to.id) {
                    return true
                } else {
                    return false;
                }
            })
            setShowDelete(false)
            setTodos(copy)
            localStorage.setItem("todoo",JSON.stringify(copy))
        }
    }
    function cheker(select) {
        const copy = todos.map((to) => {
            if (select === to.id) {
                if (to.complete === false) {
                    return {
                        title: to.title,
                        complete: true,
                        dis: "",
                        id: select
                    }
                } else {
                    return {
                        title: to.title,
                        complete: false,
                        dis: "",
                        id: select
                    }
                }
            }
            else {
                return to; 
            }
        })
        setTodos(copy)
        localStorage.setItem("todoo",JSON.stringify(copy))
    }
    return (
        <div  >
            <Dialog open={show}>
            <DialogTitle><h3 style={{color:"black"}} >{todo.title}</h3></DialogTitle>
            <DialogContent>
                <TextField value={data} onChange={(p)=>{setData(p.target.value)}}/>
            </DialogContent>
            <DialogActions>
            <Button onClick={()=>{editer()}}>Cancel</Button>
            <Button onClick={()=>{editer(todo.id)}} type="submit" form="subscription-form">
                Edit
            </Button>
            </DialogActions>
            </Dialog>


            <Dialog open={showDelete}>
                <DialogActions>
                    <DialogTitle><h3 style={{color:"black"}} >{todo.title}</h3></DialogTitle>
            <Button onClick={()=>{deleter()}}>Cancel</Button>
            <Button onClick={()=>{deleter(todo.id)}} type="submit" form="subscription-form">
                Delete
            </Button>
            </DialogActions>
            </Dialog>
            <div >
            <Card
                    sx={{
                        display: 'flex',
                        flexDirection: 'row-reverse',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: 2,
                        marginY: 1,
                        boxShadow: 3,
                    borderRadius: 2,
                        background:"#fcba03"
                    }}
                    >
                    {/* النص */}
                    <CardContent sx={{ width: '60%', padding: '8px !important' }}>
                        <Typography 
                        variant="h6"
                        sx={{
                            textDecoration: todo.complete ? 'line-through' : 'none',
                            color: todo.complete ? 'gray' : 'inherit',
                        }}
                        >
                        <h3 style={{color:"white"}} >{todo.title}</h3>
                        </Typography>
                    </CardContent>

                    {/* الأزرار */}
                    <div style={{ width: '40%', display: 'flex', justifyContent: 'flex-end' }}>
                        <Button onClick={editer}>
                        <EditIcon sx={{ color: '#c75048' }} />
                        </Button>
                        <Button onClick={deleter}>
                        <DeleteIcon sx={{ color: '#6057c9' }} />
                        </Button>
                        <Button onClick={() => cheker(todo.id)}>
                        <CheckIcon
                            sx={{
                            color: todo.complete ? 'white' : '#8bc34a',
                            backgroundColor: todo.complete ? '#8bc34a' : 'white',
                            border: '2px solid #3dbd20',
                            borderRadius: '50%',
                            padding: '2px',
                            }}
                        />
                        </Button>
                    </div>
                    </Card></div>
        </div>
)
}