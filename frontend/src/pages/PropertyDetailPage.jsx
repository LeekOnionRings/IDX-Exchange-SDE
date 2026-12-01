import { useParams } from "react-router-dom";

function PropertyDetailPage() {

    const { id } = useParams();

    return(
        <h1>HELLO WORLD! Property ID: {id}</h1>
    )

}

export default PropertyDetailPage;