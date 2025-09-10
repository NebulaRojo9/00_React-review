
// PascaleCase convention
function Message() {

    const name = "JM";

    if (name) {
        return <h1> Musta ka na, {name} </h1>;
    }
    return <h1> Wala namang pangalan </h1>;
}

export default Message;