export const EventHandling = () => {

    // function handleButtonClick() {
    //     alert("hey I am onClick Event");
    // }

    const handleButtonClick = (event) => {
        console.log(event);
        console.log(event.target);
        console.log(event.type);
        
        alert("hay I am Onclick Event");
    };

    return(
        <>
        <button onClick={handleButtonClick}>click Me</button>
        </>
    );
};

