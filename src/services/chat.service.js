exports.chat=async(messages)=>{
    const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "qwen2.5:7b",
            messages,
            stream: false
        })
    });
     const data = await response.json();
    return data.message.content;
}