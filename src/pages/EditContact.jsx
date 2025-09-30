import { Link, useParams, useNavigate } from "react-router-dom"
import { getAllContacts } from "../services/apiContacs"
import { useEffect, useState } from "react"
import { use } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"

export const EditContact = () => {
    const URL_BASE = 'https://playground.4geeks.com/contact'
    const { store, dispatch } = useGlobalReducer()
    const { theId } = useParams()

    const [contact, setContact] = useState({})
    const [contactEdited, setContactEdited] = useState({})

    const getContact = () => {
        let edit = store.contacts.find((item) => item.id == theId)
        setContact(edit)
    }

    useEffect(()=>{
        getContact()
    },[])

    const handleChange = (event) => {
        setContactEdited({
            ...contactEdited,
            [event.target.name]: event.target.value
        })
    }

    const saveChanges = async () => {
        const response = await fetch(`${URL_BASE}/agendas/danieln/contacts/${theId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactEdited)
        })
    }





    return (
        <div className="container border border-black mt-4">
            <h1 className="text-center pt-5 pb-3">Edit contact</h1>

            <div>

                <label className="from-label pb-2" htmlFor="name" >Full Name</label>
                <input onChange={handleChange} value={contactEdited.name} className="form-control mb-3" placeholder={contact.name} type="text" id="name" name="name" />

                <label className="form-label" htmlFor="email">Email</label>
                <input onChange={handleChange} value={contactEdited.email} className="form-control mb-3" placeholder={contact.email} type="text" id="email" name="email" />

                <label className="form-label" htmlFor="phone">Phone</label>
                <input onChange={handleChange} value={contactEdited.phone} className="form-control mb-3" placeholder={contact.phone} type="text" id="phone" name="phone" />

                <label className="form-label" htmlFor="address">Address</label>
                <input onChange={handleChange} value={contactEdited.address} className="form-control mb-3" placeholder={contact.address} type="text" id="address" name="address" />

                <Link to="/">
                    <button onClick={saveChanges} className="btn btn-primary col-12">Save changes</button>
                </Link>


                <Link to="/">or get back to contacts</Link>
            </div>
        </div>
    )
}