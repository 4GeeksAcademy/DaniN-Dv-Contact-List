import useGlobalReducer from "../hooks/useGlobalReducer"
import { Link } from "react-router-dom"
import { useState } from "react"

const firstContact = {
    name: "",
    phone: "",
    email: "",
    address: "",
}

export const CreateContact = () => {

    const { store, dispatch } = useGlobalReducer()
    const URL_BASE = 'https://playground.4geeks.com/contact'
    const [contact, setContact] = useState(firstContact)

    const handleChange = (event) => {
        setContact({
            ...contact,
            [event.target.name]: event.target.value
        })
    }

    const saveContact = async (event) => {
        const response = await fetch(`${URL_BASE}/agendas/danieln/contacts`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contact)
        })

        if (response.ok) {
            const data = await response.json()
            dispatch({ type: "ADD_CONTACT", payload: data })
        }

        setContact(firstContact)
    }


    return (
        <div className="container border border-black mt-4">
            <h1 className="text-center pt-5 pb-3">Add a new contact</h1>

            <div>

                <label className="from-label pb-2" htmlFor="name" >Full Name</label>
                <input onChange={handleChange} value={contact.name} className="form-control mb-3" placeholder="Full Name" type="text" id="name" name="name" />

                <label className="form-label" htmlFor="email">Email</label>
                <input onChange={handleChange} value={contact.email} className="form-control mb-3" placeholder="Enter Email" type="text" id="email" name="email" />

                <label className="form-label" htmlFor="phone">Phone</label>
                <input onChange={handleChange} value={contact.phone} className="form-control mb-3" placeholder="Enter phone" type="text" id="phone" name="phone" />

                <label className="form-label" htmlFor="address">Address</label>
                <input onChange={handleChange} value={contact.address} className="form-control mb-3" placeholder="Enter address" type="text" id="address" name="address" />

                {contact.name.trim() != "" && contact.email.trim() != "" && contact.phone.trim() != "" && contact.address.trim() != "" ?
                    <Link to="/">
                        <button onClick={saveContact} className="btn btn-primary col-12">save</button>
                    </Link>
                    :
                    <button className="btn btn-secondary col-12" disabled>Information incomplete</button>
            }

        


                <Link to="/">or get back to contacts</Link>
            </div>
        </div>
    )
}