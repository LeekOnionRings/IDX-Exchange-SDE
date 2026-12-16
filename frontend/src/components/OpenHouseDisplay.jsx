function OpenHouseDisplay({ openhouse }) {

    //Formatting the open house date
    const formattedDate = new Date(openhouse.OpenHouseDate)
        .toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    //Formatting the open house time
    const [startHours, startMinutes] = openhouse.OH_StartTime.split(":");
    const [endHours, endMinutes] = openhouse.OH_EndTime.split(":");

    //Handles the case where midnight is 00:00:00
    let displayStartHours = startHours;
    let displayEndHours = endHours;
    if(startHours == 0) {
        displayStartHours = 12;
    }
    if(endHours == 0) {
        displayEndHours = 12;
    }

    //Parsing all_data string for open house remarks
    let allDataArray = [];
    let remarks = "";
    try {
        allDataArray = JSON.parse(openhouse.all_data ?? "[]");
        remarks = allDataArray.OpenHouseRemarks;
    } catch(e) {
        console.error("Invalid all_data JSON: ", e);
    }

    return(
        <>
            
            <div>Date: {formattedDate}</div>

            {startHours > 12 ? (
                <div>Start Time: {startHours-12}:{startMinutes} PM</div>
            ) : startHours == 12 ? (
                <div>Start Time: {startHours}:{startMinutes} PM</div>
            ) : (
                <div>Start Time: {displayStartHours}:{startMinutes} AM</div>
            )}

            {endHours > 12 ? (
                <div>End Time: {endHours-12}:{endMinutes} PM</div>
            ) : endHours == 12 ? (
                <div>End Time: {endHours}:{endMinutes} PM</div>
            ) : (
                <div>End Time: {displayEndHours}:{endMinutes} AM</div>
            )}

            {remarks &&
            (<div>Remarks: {remarks}</div>)}
            
        </>
    )

}

export default OpenHouseDisplay;