import "../styles/contacts.css"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { getAllContacts } from "../services/apiContacs"
import Swal from "sweetalert2"


export const Contacts = () => {
    const { store, dispatch } = useGlobalReducer()
    const URL_BASE = 'https://playground.4geeks.com/contact'

    useEffect(() => {
        loadPageContacts()
    }, [])

    const loadPageContacts = async () => {
        const response = await getAllContacts()
        dispatch({type:"SET_CONTACTS", payload : response})
    }   


    const deleteContact = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                    const response = fetch(`${URL_BASE}/agendas/danieln/contacts/${id}`, {
                        method: "DELETE",
                    })
                    getAllContacts()
                    loadPageContacts()
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });

    }

    return (
        <div className="container">

            <Link to="/create-contact" className="d-flex justify-content-end">
                <button className="btn btn-success mt-2 mb-3" >new contact</button>
            </Link>
            {store.contacts.map((item) => {
                return (
                    <div key={item.id} className="rounded contacts-contact d-flex justify-content-between   m-0">
                        <div className="col-4 d-flex">
                            <img className="contacts-img me-5" src="https://www.citypng.com/public/uploads/preview/profile-user-round-white-icon-symbol-png-701751695033499brrbuebohc.png?v=2025090109" alt="" />

                            <div className="contacts-list">
                                <p className="contacts-name">{item.name}</p>

                                <div className="contacts-address">
                                    <i className="fa-solid fa-location-dot"></i>
                                    <p className="m-0">{item.address}</p>
                                </div>

                                <div className="contacts-phone">
                                    <i className="fa-solid fa-phone"></i>
                                    <p className="m-0">{item.phone}</p>
                                </div>

                                <div className="contacts-email">
                                    <i className="fa-solid fa-envelope"></i>
                                    <p className="m-0">{item.email}</p>
                                </div>
                            </div>
                        </div>

                        <div className="contacts-edit-delete">
                            <Link to={`contact/${item.id}`} >
                                <i className="fa-solid fa-pencil me-5"></i>
                            </Link>
                            <i onClick={() => deleteContact(item.id)} className="fa-solid fa-trash"></i>
                        </div>



                    </div>
                )
            })}
        </div>
    )
}