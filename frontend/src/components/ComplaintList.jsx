function ComplaintList({

    complaints,

    deleteComplaint,

    updateStatus

}) {

    return (

        <div>

            <h2>Complaint List</h2>

            {
                complaints.map((comp) => (

                    <div
                        key={comp._id}
                        className="card"
                    >

                        <h3>
    {comp.title}
</h3>

<p>

    <b>Status:</b>

    <span
        style={{
            color:
            comp.status === "Resolved"
            ? "green"
            : "red"
        }}
    >

        {comp.status}

    </span>

</p>

                        <p>
                            <b>Name:</b>
                            {comp.name}
                        </p>

                        <p>
                            <b>Email:</b>
                            {comp.email}
                        </p>

                        <p>
                            <b>Category:</b>
                            {comp.category}
                        </p>

                        <p>
                            <b>Location:</b>
                            {comp.location}
                        </p>

                        <p>

    <b>Date:</b>

    {
        new Date(comp.createdAt)
        .toLocaleDateString()
    }

</p>

                        <p>
                            <b>Status:</b>
                            {comp.status}
                        </p>

                        <p>
                            <b>Description:</b>
                            {comp.description}
                        </p>

                        <button
                            onClick={() =>
                            updateStatus(
                                comp._id
                            )}
                        >
                            Resolve
                        </button>

                        <button
                            onClick={() =>
                            deleteComplaint(
                                comp._id
                            )}
                        >
                            Delete
                        </button>

                    </div>
                ))
            }

        </div>
    );
}

export default ComplaintList;