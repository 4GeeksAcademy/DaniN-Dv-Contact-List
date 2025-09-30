const URL_BASE = 'https://playground.4geeks.com/contact'

export const getAllContacts = async () => {
        try {

            const response = await fetch(`${URL_BASE}/agendas/danieln/contacts`, {
                method: 'GET'
            })
            const data = await response.json()

            if (response.ok) {
                return data.contacts

            } else if(response.status == 404){
                createAgenda()
            }
            else {
                throw new Error("Error al crear el usuario")
            }
        } catch(error) {
            console.log(error)
        }
    }

    const createAgenda = async (event) => {
        const response = await fetch(`${URL_BASE}/agendas/danieln`, {
            method: 'POST'
        })
        
        if (response.ok) {
            getAllContacts()
        }

    }