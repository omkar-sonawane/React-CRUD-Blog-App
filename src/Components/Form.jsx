import React, { useEffect, useState } from 'react'
import { postData, updateData } from '../API/PostApi';

const Form = ({ data, setData ,updateDataApi,setUpdateDataApi}) => {

    const [addData, setAddData] = useState({
        title: "",
        body: ""
    })

    let isEmpty = Object.keys(updateDataApi).length === 0;


    //get the updated data and add into input field

    useEffect(()=>{
        updateDataApi &&
        setAddData({
            title:updateDataApi.title || " ",
            body:updateDataApi.body || " ",
        })
    },[updateDataApi])

    // when user enter input
    const handleInputChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setAddData((prev) => {
            return {
                ...prev,
                [name]: value,
            }
        })
    }

    // add posts in api
    const addPostData = async () => {
        const res = await postData(addData)

        console.log("response", res)

        if (res.status === 201) {
            // setData([...data, res.data])
            setData([ res.data, ...data])
            setAddData({title:"",body:""})
        }
    }

    // updatePostData

    const updatePostData = async() =>{

        try {
            const res = await updateData(updateDataApi.id,addData)

            setData((prev)=>{
                console.log(prev)
                return prev.map((curElem)=>{
                    return curElem.id === updateDataApi.id ? res.data : curElem;
                })
            });
                        setAddData({title:"",body:""})
                        setUpdateDataApi({})

            
        } catch (error) {
            console.log(error)
        }
       
    }

    // form submission

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const action = e.nativeEvent.submitter.value;
        // console.log("action",action)
        if (action === "Add"){
            addPostData();
        }else if(action === "Edit"){
            updatePostData();
        }
        
    }

    return (
        <form onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor='title'></label>
                <input type=" " autoComplete='off' id='title' name='title' placeholder='Add Title'
                    value={addData.title}
                    onChange={handleInputChange}  required/>
            </div>

            <div>
                <label htmlFor='body'></label>
                <input type=" " autoComplete='off' id='body' name='body' placeholder='Add Post'
                    value={addData.body}
                    onChange={handleInputChange} />
            </div>

            <button type='submit' value={isEmpty? "Add": "Edit"}>{isEmpty ? "Add": "Edit"}</button>

        </form>
    )
}

export default Form
