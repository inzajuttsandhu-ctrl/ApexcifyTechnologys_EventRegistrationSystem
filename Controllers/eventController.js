const events = require('../data/events');

exports.getAllEvents = (req, res) => {
    res.json(events);
};

exports.getEventById = (req, res) => {
    const id = parseInt(req.params.id);
    const event = events.find(e => e.id === id);
    
    if (!event) {
        return res.status(404).json({ 
            message: "Event not found" 
        });
    }
    
    res.json(event);
};