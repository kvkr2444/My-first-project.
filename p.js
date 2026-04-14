document.getElementById('fetchDataBtn').addEventListener('click', fetchData);

async function fetchData() {
    const dataContainer = document.getElementById('data-container');
    dataContainer.innerHTML = 'Fetching data...';

    try {
        const response = await fetch('http://localhost:3000/api/data'); // Replace with your backend endpoint URL
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        dataContainer.innerHTML = `
            <h2>Data from Backend:</h2>
            <pre>${JSON.stringify(data, null, 2)}</pre>
        `;
    } catch (error) {
        console.error('Error fetching data:', error);
        dataContainer.innerHTML = 'Failed to fetch data. Check the console for more details.';
    }
}

window.onload = function() {
    // Show interface-1 first to start the animation
    showInterface(0); 
    
    // Then, after 4 seconds, show interface-2
    setTimeout(() => {
        showInterface(1);
    }, 4000); 
}