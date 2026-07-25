const service=require('../services/chat.service')
const taskService=require('../services/task.services')
exports.chat= async (req,res)=>{
    let messages=[
        {
            role:'System',
            content:`
            You are manager of a taskmanager application,
            you have 5 tools
            getAlltasks()
            createTask(temp)
            updateTask(id)
            deleteTask(id)
            finalTool

            getAlltask tool fetches all the tasks stored, and doesn't need any parameter 
            {
                "tool":"getAlltasks",
            }

            createTask tool creates a new task, and requires a json object of the following example structure,
            {
                "tool":"createTask",
                "arguments":{
                    "title":"have breakfast",
                    "completed":false
                }
            }
            if  in the user message , it is mentioned that the task being discussed is completed then "completed":true else "completed":false
            
            updateTask tool updates an existing task by id, which is passed in parameter
            {
                "tool":"getAlltasks",
                "arguments":{
                "id":5
                }
            }

            deleteTask tool deletes an existing task by id, which is passed in parameter
            {
                "tool":"getAlltasks",
                "arguments":{
                "id":5
                }
            }
             
            finaltool this is the tool that sends final response to the user, rest all are intermediary tools, and should follow the following structure
            {
                "tool":"finalTool",
                "arguments":{
                    "finalmessage":"here are the tasks "
                }
            }
            Strict rule: repsond always in Json format, do not answer naturally.
            `
        }
    ]
    let message=req.body.message
    console.log(messages)
        messages.push({
            role:'user',
            content:message
        })
    while(true)
    {
        
        const reply= await service.chat(messages)
        console.log(`model reply ${reply}`)
        const toolCall=JSON.parse(reply);
        messages.push({
            role:'assistant',
            content:JSON.stringify(toolCall,null,2)
        })
        const tool=toolCall.tool
        if(tool==='getAlltasks')
        {
            const tasks= taskService.getAllTasks()
            messages.push({
                role:'user',
            content:JSON.stringify(tasks)
            })
        }
        else if(tool==='createTask')
        {
            const tasks= taskService.createTask(toolCall.arguments)
            messages.push({
                role:'user',
            content:JSON.stringify(tasks)
            }) 
        }
        else if(tool==='updateTask')
        {
            const tasks= taskService.updateTask(toolCall.arguments.id)
            messages.push({
                role:'user',
            content:JSON.stringify(tasks)
            }) 
        }
        else if(tool==='deleteTask')
        {
            const tasks= taskService.deleteTask(toolCall.arguments.id)
            messages.push({
                role:'user',
            content:JSON.stringify(tasks)
            }) 
        }else if(tool==='finalTool')
        {
            return res.json(toolCall.arguments.finalmessage);
        }
        else{
            messages.push({
                role:'user',
                content:"plese select valid tool"
            })
        }
    }

}