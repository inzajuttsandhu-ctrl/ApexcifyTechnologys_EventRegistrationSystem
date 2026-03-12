const events = require('../data/events');
const registrations = require('../data/registrations');

exports.registerForEvent = (req, res) => {
    const eventId = parseInt(req.params.id);
    const { userName, userEmail } = req.body;
    
    if (!userName || !userEmail) {
        return res.status(400).json({ 
            message: "Name and email are required" 
        });
    }
    
    const event = events.find(e => e.id === eventId);
    if (!event) {
        return res.status(404).json({ 
            message: "Event not found" 
        });
    }
    
    if (event.registered >= event.capacity) {
        return res.status(400).json({ 
            message: "Event is full" 
        });
    }
    
    const alreadyRegistered = registrations.find(
        r => r.eventId === eventId && r.userEmail === userEmail
    );
    
    if (alreadyRegistered) {
        return res.status(400).json({ 
            message: "Already registered" 
        });
    }
    
    const newRegistration = {
        id: registrations.length + 1,
        eventId,
        userName,
        userEmail,
        registeredAt: new Date()
    };
    
    registrations.push(newRegistration);
    event.registered += 1;
    
    res.status(201).json({
        message: "Registration successful!",
        registration: newRegistration
    });
};

exports.getMyRegistrations = (req, res) => {
    const { email } = req.query;
    
    if (!email) {
        return res.status(400).json({ 
            message: "Email is required" 
        });
    }
    
    const myRegs = registrations.filter(r => r.userEmail === email);
    
    const result = myRegs.map(reg => {
        const event = events.find(e => e.id === reg.eventId);
        return {
            registrationId: reg.id,
            eventTitle: event?.title,
            eventDate: event?.date,
            registeredAt: reg.registeredAt
        };
    });
    
    res.json(result);
};

exports.cancelRegistration = (req, res) => {
    const regId = parseInt(req.params.id);
    const index = registrations.findIndex(r => r.id === regId);
    
    if (index === -1) {
        return res.status(404).json({ 
            message: "Registration not found" 
        });
    }
    
    const registration = registrations[index];
    const event = events.find(e => e.id === registration.eventId);
    
    if (event) {
        event.registered -= 1;
    }
    
    registrations.splice(index, 1);
    
    res.json({ 
        message: "Registration cancelled successfully" 
    });
};