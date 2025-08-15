import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen, X } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'

//const skills = ['JavaScript', 'React', 'Node.js', 'CSS'];
const isResume = true;

const Profile = () => {

  const [open, setOpen] = useState(false);
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const { user } = useSelector(store => store.auth);
  return (
    <div>
      <Navbar />
      <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <Avatar className='h-24 w-24'>
              <AvatarImage src={user?.profile?.profilePhoto || "/assets/logo.png"} alt="profile" />
            </Avatar>
            <div>
              <h1 className='font-medium text-xl'>{user?.fullname}</h1>
              <p>{user?.profile?.bio}</p>
            </div>
          </div>
          <Button onClick={() => setOpen(true)} className='text-right' variant='outline'><Pen /></Button>
        </div>
        <div className='my-5'>
          <div className='flex items-center gap-3 my-2'>
            <Mail />
            <span>{user?.email}</span>
          </div>
          <div className='flex items-center gap-3 my-2'>
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div className='my-5'>
          <h1>Skills</h1>
          <div className='flex items-center gap-1'>

            {
              user?.profile?.skills.length != 0 ? user?.profile?.skills.map((item, index) => <Badge key={index}>{item}</Badge>) : <span>NA</span>
            }
          </div>
        </div>
        <div className='grid w-full max-w-sm items-center gap-1.5'>
          <Label className='text-md font-bold'>Resume</Label>
          {
            user?.profile?.resume ? (
              <div className='flex flex-col gap-2'>
                <div className='text-sm text-gray-600 mb-1'>
                  📄 {user?.profile?.resumeOriginalName || 'Resume.pdf'}
                </div>
                <div className='flex gap-3'>
                  <button
                    onClick={() => setPdfViewerOpen(true)}
                    className='text-blue-500 hover:underline cursor-pointer text-sm'
                  >
                    👁️ View
                  </button>
                </div>
              </div>
            ) : <span>NA</span>
          }
        </div>
      </div>
      <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
        <h1 className='font-bold text-lg my-5'>Applied jobs</h1>
        <AppliedJobTable />
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />

      {/* PDF Viewer Modal */}
      {pdfViewerOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
          <div className='bg-white rounded-lg w-[90vw] h-[90vh] flex flex-col'>
            <div className='flex justify-between items-center p-4 border-b'>
              <h3 className='text-lg font-semibold'>
                📄 {user?.profile?.resumeOriginalName || 'Resume.pdf'}
              </h3>
              <button
                onClick={() => setPdfViewerOpen(false)}
                className='text-gray-500 hover:text-gray-700'
              >
                <X size={24} />
              </button>
            </div>
            <div className='flex-1 p-4'>
              <iframe
                src={`https://docs.google.com/viewer?url=${encodeURIComponent(user?.profile?.resume)}&embedded=true`}
                className='w-full h-full border rounded'
                title='Resume PDF Viewer'
              />
            </div>
            <div className='p-4 border-t flex gap-3'>
              <a
                href={user?.profile?.resume}
                target='_blank'
                rel='noopener noreferrer'
                className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
              >
                🔗 Open in New Tab
              </a>
              <a
                href={user?.profile?.resume}
                download={user?.profile?.resumeOriginalName || 'resume.pdf'}
                className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600'
              >
                ⬇️ Download
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile