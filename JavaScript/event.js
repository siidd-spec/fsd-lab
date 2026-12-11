import EventEmitter from "events";

const emitter = new EventEmitter();

//Register Event
emitter.on("orderPlaced", (orderName, value) =>{
    console.log('Order ${orderName} with ${value} has been placed successfully');
});

emitter.on("orderPlaced", () => {
    console.log('Notification has been sent successfully');
});

emitter.on("orderPlaced", () => {
    console.log('Inventory Updated');
});

//Trigger Event
emitter.emit("orderPlaced", "iPhone 18", 159000);
// emitter.listenerCount();
// emitter.eventNames();
// emitter.removeListener();
// emitter.removeAllListeners();