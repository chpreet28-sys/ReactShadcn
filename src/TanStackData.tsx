import { Button } from '@base-ui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query' 

export const TanStackData = () => {

    const {data, isLoading, isError, error} = useQuery({
        queryKey: ["dummy"],
        queryFn: async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')

            if(!response.ok){
                throw new Error("Failed to fetch posts")
            }
            console.log(response);
            
            return response.json()
        }
    })

    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: async (data: {name:string, message:string}) => {
            const response = await fetch('http://localhost:3001/api/test',{
                method:'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body:JSON.stringify(data)
            })
            if(!response.ok){
                throw new Error("Failed to add data")
            }
            return response.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["dummy"]
            })
        },
        // retry: 3
    })

    if(isLoading)return <p>Loading...</p>
    if(isError)return <p>{error.message}</p>


  return (
    <div>
        <h1 className='text-2xl text-violet-300'>{data.title}</h1>
        <h2 className='text-2xl text-violet-300'>{data.body}</h2>

        <Button className='m-4 p-2 bg-amber-600 text-white rounded-2xl' onClick={() => {
            mutation.mutate({name: "Preet",message:"Hello from POST"})
        }}>
            Add Data
        </Button>

        {mutation.isPending && <p>Adding Data</p>}
        {mutation.isSuccess && <p className='text-2xl text-black'>{mutation.data.message}  .............</p>}
        {mutation.isError && <p className='text-2xl text-violet-300' >{mutation.error.message}</p>}
    </div>
  )
}
