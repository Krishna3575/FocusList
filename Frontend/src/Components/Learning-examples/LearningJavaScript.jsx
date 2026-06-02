const person = {
    name: "Krishna Bagla",
    address: {
        Line1: "123 Street",
        City: "New York",
        Zipcode: "10001"
    },
    profiles: ['twitter', 'LinkedIn', 'Instagram'],
    printProfile:()=>{
        person.profiles.forEach(profile => console.log(profile));
    }
}
// printProfile:()=>{console.log(person.profiles[0]);} is equivalent to-
// function printProfile(){
//     console.log(person.profiles[0]);
// }

export default function LearningJavaScript(){
    return(
        <>
            <div>{person.name}</div> 
            <div>{person.address.Line1},{person.address.City}- {person.address.Zipcode}</div> 
            <div>{person.profiles[0]}</div>
            <div>{person.profiles[1]}</div>
            <div>{person.profiles[2]}</div>
            <button onClick={person.printProfile}>Print Profile</button>
        </>
    );
}