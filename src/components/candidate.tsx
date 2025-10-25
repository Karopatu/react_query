import type { CandidateType } from '@/types/candidate'

import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'
import { deleteCandidate } from '@/api/candidates'
import { useMutation,useQueryClient } from '@tanstack/react-query'


type CandidateProps = {
  data: CandidateType
}

const Candidate = (props: CandidateProps) => {
  const { name, age, experience, status, skills, working, id  } = props.data
  const queryClient = useQueryClient()

  const { mutate } = useMutation({
    mutationFn: deleteCandidate,
    onSuccess: () => {
      alert('Candidato eliminado correctamente')
      queryClient.invalidateQueries({ queryKey: ['candidates'] })
    },
    onError: (error: any) => {
      alert(`Error al eliminare: ${error.message}`)
    },
  })

  return (
    <article className="border border-gray-300 rounded-lg p-4 shadow-md flex-col w-[300px]">
      <div className="flex items-center mb-4 gap-4 justify-between">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <p
          className={cn(
            'text-white text-sm font-semibold px-2 py-1 rounded-full',
            getStatusColor(status),
          )}
        >
          {status}
        </p>
      </div>
      <p className="text-gray-600">Age: {age}</p>
      <p className="text-gray-600">Experience: {experience} years</p>

      {working && <p className="text-green-500">Currently working</p>}
      {!working && <p className="text-red-500">Not currently working</p>}

      <h3 className="text-lg font-semibold text-gray-800 mt-2">Skills:</h3>
      <ul>
        {skills.map((skill, index) => (
          <li className="text-gray-600 text-sm" key={index}>
            {skill}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-between gap-2">

        <Link
          to="/form/$id"
          params={{ id }}
          className="flex-1 flex items-center justify-center bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded"
        >
          Actualizar
        </Link>
        <button
          onClick={() => {
            if (confirm('¿Estás seguro de eliminar este candidato?')) {
              mutate(id)
            } 
          }}
          className="flex-1 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded"
          >
          Borrar
        </button>
      </div>
      
      <div className='mt-2'>
      <button
          onClick={copyData}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded w-full"
      >
          Copy data
      </button>
      </div>
      

    </article>
  )

  function copyData() {
    const textToCopy = `Name: ${name}, Status: ${status}, Working: ${working}, Age: ${age}, Experience: ${experience}, Skills: ${skills.join(
      ', ',
    )}`

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => alert('Data copied to clipboard!'))
      .catch((err) => console.error('Failed to copy: ', err))
  }

  function getStatusColor(s: string) {
    switch (s) {
      case 'Pending':
        return 'bg-orange-400'
      case 'Reviewing':
        return 'bg-indigo-500'
      case 'Interviewing':
        return 'bg-purple-600'
      case 'Hired':
        return 'bg-green-600'
      default:
        return 'bg-gray-500'
    }
  }
}

export default Candidate