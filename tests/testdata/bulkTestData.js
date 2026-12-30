const bulkTestdata = Array.from({ length: 50 },(_, i) => {
    const num = i + 1;

    return {
        account: {
            Name: `Account${num}`
        },

        contact: {
            FirstName: 'Contact',
            LastName: `Person${num}`,
            Email: `contact${num}@example.com`,

        },
        case: {
            Subject: `Bulk_Case_${num}`,
            Status: 'New',
            Origin: 'Phone',
            Priority: 'Medium'
        }
    }
});

module.exports = {bulkTestdata};