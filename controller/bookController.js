const Book = require('../models/books');

exports.borrowBook = async (req, res) => {
    try {
        const { studentId, attendantId, returnDate } = req.body;
        const book = await Book.findById(req.params.id);

        if (!book){ 
        return res.status(400).json({ message : 'Book not found'});
        }
        if(book.status === 'OUT'){
            return res.status(400).json({ message : 'Book is currently unavailable'});
        }
        book.status = 'OUT';
        book.borrowedby = studentId;
        book.issuedby = attendantId;
        book.returnDate = returnDate;

        await book.save();
        return res.status(200).json({ message : 'Book borrowed successfully', book });  
    }
    catch(error)
    {
        return res.status(500).json({ message : 'An error occurred while borrowing the book', error: error.message });  
    }
    
};
