async function deleteStudent() {
    try {
        const response = await fetch('http://localhost:5000/api/students/1', {
            method: 'DELETE'
        });

        const data = await response.json();

        console.log('Status:', response.status);
        console.log('Response:', data);

    } catch (error) {
        console.log('Error:', error.message);
    }
}

deleteStudent();