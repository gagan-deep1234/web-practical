import react from 'react';
const react {useeffect, useState} = react;
const app = () => {
    const [data, setData] = useState();
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => response.json())
            .then(json => setData(json));
    }, []);
    return (
        <div>
            <h1>Data from API:</h1>
            {data ? (
                <pre>{JSON.stringify(data, null, 2)}</pre>
            ) : (
                <p>Loading...</p>
            )}
        </div>
        return (<div>
            <h1>Data from API:</h1>
            {data ? (
                <pre>{JSON.stringify(data, null, 2)}</pre>
            ) : (             <p>Loading...</p>           )}    </div>  
    );
}
export default app;
   