interface ServiceRequest {
    name: string;
    email: string;
    serviceType: string;
    description: string;
    status: string;
}

const sampleRequest: ServiceRequest = {
    name: "test user",
    email: "test@mail.com",
    serviceType: "water supply",
    description:"leaking pipe in the kitchen",
    status: "pending"
};
console.log("Sample Service Request:", sampleRequest);