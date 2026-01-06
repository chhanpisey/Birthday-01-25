import { useEffect, useState } from 'react'
import './App.css'
import ReactConfetti from 'react-confetti'

function App() {
  const [loading, setLoading] = useState(false)
  const [home, setHome] = useState(false)
  const [page1 , setPage1] = useState(false)
  const [page2 , setPage2] = useState(false)
  const [page3 , setPage3] = useState(false)
  const [nopage, setNopage] = useState(false)
  const [page4 , setPage4] = useState(false)
  const [whish , setWhish] = useState(false)
  const [photo , setPhoto] = useState(false)
  const [song , setSong] = useState(false)
  const [showModal, setShowModal] = useState(false);
  const [printing, setPrinting] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = "Hello! jkj"
  const [typedText1, setTypedText1] = useState('')
  const fullText1 = "ត្រៀមខ្លួនរួចហើយឬនៅ?"

  // On mount, load last page from localStorage
  useEffect(() => {
    const lastPage = localStorage.getItem('currentPage')
    switch(lastPage) {
      case 'page1': setPage1(true); break
      case 'page2': setPage2(true); break
      case 'page3': setPage3(true); break
      case 'page4': setPage4(true); break
      case 'nopage': setNopage(true); break
      case 'whish': setWhish(true); break
      case 'photo': setPhoto(true); break
      case 'song': setSong(true); break
      default: setHome(true); break
    }
  }, [])

  // Typing effect
  useEffect(() => {
    if (page1) {
      let index = 0
      const interval = setInterval(() => {
        setTypedText(fullText.slice(0, index + 1))
        index++
        if (index === fullText.length) clearInterval(interval)
      }, 150)
    }
    if (page3) {
      let index = 0
      const interval = setInterval(() => {
        setTypedText1(fullText1.slice(0, index + 2))
        index++
        if (index === fullText1.length) clearInterval(interval)
      }, 150)
    }
  }, [page1, page3])

  // Helper to reset all pages
  const resetPages = () => {
    setHome(false)
    setPage1(false)
    setPage2(false)
    setPage3(false)
    setPage4(false)
    setNopage(false)
    setWhish(false)
    setPhoto(false)
    setSong(false)
    setPrinting(false)
  }

  // Unified page switcher
  const goToPage = (page: string) => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      resetPages()
      switch(page) {
        case 'home': setHome(true); break
        case 'page1': setPage1(true); break
        case 'page2': setPage2(true); break
        case 'page3': setPage3(true); break
        case 'page4': setPage4(true); break
        case 'nopage': setNopage(true); break
        case 'whish': setWhish(true); break
        case 'photo': setPhoto(true); break
        case 'song': setSong(true); break
      }
      localStorage.setItem('currentPage', page)
    }, 800)
  }

  return (
    <div className="min-w-80 max-w-250 w-auto items-center justify-center mx-auto flex overflow-hidden">

      {/* Loading overlay */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <img src="src/assets/birthday.gif" alt="Loading..." className="w-40 h-40" />
        </div>
      )}

      {/* Home Page */}
      {!loading && home && (
        <div className="relative w-full h-screen ">
          <img 
            src="src/assets/bg1.JPG" 
            alt="Background" 
            className="w-full h-full object-cover object-center" 
            onClick={() => goToPage('page1')}
          />
          <img 
            src="src/assets/up.png" 
            alt="icon" 
            className="absolute w-14 h-14 md:w-20 md:h-20 top-[55%] left-1/2 animate-bounce -translate-x-1/2 -translate-y-1/2" 
          />
        </div>
      )}

      {/* Page 1 */}
      {!loading && page1 && (
        <div className="w-full h-screen items-center justify-center relative flex">
          <img src="src/assets/hello.png" alt="hello" className="md:w-125 md:h-120 object-cover object-center" />
          <img src="src/assets/left.png" alt="back" className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer" onClick={() => goToPage('home')}/>
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full'>
            <p className="text-4xl font-bold text-black text-center">{typedText}</p>
            {typedText === fullText && (
              <div className="flex items-center mt-4 justify-center">
                <button className='px-3 py-1 bg-amber-500 rounded-lg text-lg' onClick={() => goToPage('page2')}>ចុចបន្ទាប់</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Page 2 */}
      {!loading && page2 && (
        <div className="w-full h-screen flex items-center justify-center relative">
          <img src="src/assets/pg2.jpg" alt="hello" className="md:w-125 md:h-120 object-cover object-center"/>
          <img src="src/assets/left.png" alt="back" className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer" onClick={() => goToPage('page1')}/>
          <div className="absolute top-[43%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4">
            <p className="text-xl md:text-2xl font-bold text-black text-center mb-3">
              ចង់ដឹងមានអ្វីទៀតអត់? ចុចអាក្រោមហ្នឹងហូវ
            </p>
            <div className="flex items-center justify-center gap-8">
              <button className="px-2 py-1 bg-amber-500 rounded-lg text-lg md:text-xl" onClick={() => goToPage('page3')}>Yes</button>
              <button className="px-2 py-1 bg-amber-500 rounded-lg text-lg md:text-xl" onClick={() => goToPage('nopage')}>No</button>
            </div>
          </div>
        </div>
      )}

      {/* No Page */}
      {!loading && nopage && (
        <div className="w-full h-screen flex flex-col items-center justify-center px-6">
          <img src="src/assets/why.jpg" alt="bye" className="md:w-100 md:h-90 object-cover object-center"/>
          <p className="text-xl font-bold text-black text-center mt-6">Why?</p>
          <p className="text-xl font-bold text-black text-center mt-2">
            gg lob men ah na oy juj No tv juj Yes vinh oy lern
          </p>
          <audio 
            src="src/assets/ahh.mp3"
            autoPlay 
          ></audio>
          <button className="px-4 py-2 bg-amber-500 rounded-lg text-lg md:text-xl mt-8" onClick={() => goToPage('page2')}>ត្រឡប់ក្រោយ</button>
        </div>
      )}

      {/* Page 3 */}
      {!loading && page3 && (
        <div className="w-full h-screen overflow-hidden relative flex items-center justify-center">
          {/* Background */}
          <img
            src="src/assets/bg.jpg"
            alt="bye"
            className="object-cover object-center md:h-290 lg:h-200"
          />

          {/* Back button */}
          <img
            src="src/assets/left.png"
            alt="back"
            className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer"
            onClick={() => goToPage('page2')}
          />

          {/* Typed text fixed at custom position */}
          <div className="absolute top-[36%] left-[5%] md:left-[21%] lg:left-[30%] w-52 text-center">
            <p className="text-3xl font-bold text-amber-700 tracking-wide leading-12">
              {typedText1}
            </p>
            {typedText1 === fullText1 && (
              <button
                className="px-3 py-1 bg-amber-500 rounded-lg text-xl mt-4 "
                onClick={() => goToPage('page4')}
              >
                រួចហើយ
              </button>
            )}
          </div>
        </div>
      )}

      {/* Page 4 */}
      {!loading && page4 && (
        <div className="w-full h-screen flex items-center justify-center relative">
          <img src="src/assets/bg2.JPG" alt="Background" className="w-full h-full object-cover object-center"/>
          <img
            src="src/assets/left.png"
            alt="back"
            className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer"
            onClick={() => goToPage('page3')}
          />
          <div className="absolute w-full top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-3xl md:text-4xl font-bold text-black text-center mb-4">
              Happy Birthday to you jkj !
            </p>
            <p className="text-xl md:text-2xl text-black text-center">
              ស្លាញ់មួយណា រើសមួយហ្នឹងទៅ​ ហត់ម៉េស!
            </p>

            {/* Icons */}
            <div className="mt-16 flex items-center justify-center gap-14 md:gap-22">
              <img src="src/assets/wish.png" alt="wish" className="w-18 h-18 object-cover object-center cursor-pointer" onClick={() => goToPage('whish')}/>
              <img src="src/assets/photo.png" alt="wish" className="w-18 h-18 object-cover object-center cursor-pointer" onClick={() => goToPage('photo')}/>
              <img src="src/assets/song.png" alt="wish" className="w-18 h-18 object-cover object-center cursor-pointer" onClick={() => goToPage('song')}/>
            </div>
          </div>
        </div>
      )}

      {/* Whish Page */}
      {!loading && whish && (
        <div className="w-full h-screen flex relative items-center justify-center bg-black">
          <img src="src/assets/pg3.JPG" alt="Background" className="object-cover object-center"/>
          <img
            src="src/assets/left.png"
            alt="back"
            className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer"
            onClick={() => goToPage('page4')}
          />
          <div className="absolute top-[47%] left-[52%] transform -translate-x-1/2 -translate-y-1/2">
            <p className="text-lg md:text-3xl font-bold text-white w-70 md:w-110 tracking-wide leading-6 md:leading-9 text-justify">
              Happy Birthday to you jkj! <br/>
              សូមឲ្យមានសុខភាពល្អ សំណាងល្អ ការងារល្អ និងជោគជ័យក្នុងជីវិត!
              ជូនពរឲ្យឆ្នាំថ្មីនៃជីវិតនេះពោរពេញដោយឱកាសថ្មីៗ និងការផ្តល់ជូនដ៏អស្ចារ្យ! 
              សូមឲ្យក្តីសុបិន្តរបស់ក្លាយជាការពិត និងឲ្យមានភាពរីកចម្រើនក្នុងគ្រប់វិស័យនៃជីវិត! 
              សូមអរគុណដែលបានជាមិត្តដ៏ល្អ និងជាផ្នែកមួយនៃជីវិតខ្ញុំ!
              សូមឲ្យថ្ងៃនេះ និងរាល់ថ្ងៃពោរពេញដោយសេចក្តីសុខ និងភាពរីករាយ! <br/>
              Happy Birthday once again!
            </p>
          </div>
        </div>
      )}

      {!loading && photo && (
        <div className="w-full h-screen flex items-center justify-center relative mx-auto">
          {/* Background blur circle */}
          <div
            className="absolute w-120 h-150 rounded-full
                      bg-linear-to-br from-yellow-300 via-amber-400 to-yellow-500
                      opacity-60 blur-3xl z-0
                      top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          ></div>

          {/* Image container */}
          <div className="relative z-10 flex flex-col items-center justify-start mb-auto mt-10">
            {/* Print image */}
            <img
              src="src/assets/print.png"
              alt="print"
              className="w-90 relative z-10"
            />

            {/* Print layout below image */}
            {printing && (
              <div className="-mt-9 w-55 grid grid-rows-4 bg-white p-2 gap-2 shadow-lg animate-print z-10">
                <img src="src/assets/1.JPG" alt="photo1" className="w-full h-42 object-cover object-center"/>
                <img src="src/assets/2.JPG" alt="photo2" className="w-full h-42 object-cover object-center"/>
                <img src="src/assets/3.JPG" alt="photo3" className="w-full h-42 object-cover object-center"/>
                <img src="src/assets/4.JPG" alt="photo4" className="w-full h-42 object-cover object-center"/>
              </div>
            )}

            {/* Buttons */}
            <div className="mt-8 flex gap-4">
              {!printing ? (
                // Print button when NOT printing
                <button
                  onClick={() => setPrinting(true)}
                  className="px-4 py-2 bg-amber-500 rounded-lg text-lg"
                >
                  ព្រីនរូបថត
                </button>
              ) : (
                // Back + Collect buttons when printing
                <>
                  <button
                    onClick={() => goToPage('page4')}
                    className="px-4 py-2 bg-amber-500 rounded-lg text-lg"
                  >
                    ត្រឡប់ក្រោយ
                  </button>
                  <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-green-500 rounded-lg text-lg"
                  >
                    រូបភាព
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Modal for collected images */}
          {showModal && (
            <div className="fixed inset-0 backdrop-blur-md bg-white/20 flex items-center justify-center z-50">
              {/* Confetti effect */}
              <ReactConfetti
                width={window.innerWidth} 
                height={window.innerHeight} 
                recycle={false} // stops after one burst
                numberOfPieces={200} 
              />

              <div className="bg-white p-4 rounded-lg relative shadow-lg">
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute -top-7 -right-7 text-2xl font-bold"
                >
                  ✕
                </button>
                {/* Grid with 4 rows */}
                <div className="grid grid-rows-4 gap-4 w-60 mx-auto">
                  <img src="src/assets/1.JPG" alt="photo1" className="w-full h-46 object-cover object-center"/>
                  <img src="src/assets/2.JPG" alt="photo2" className="w-full h-46 object-cover object-center"/>
                  <img src="src/assets/3.JPG" alt="photo3" className="w-full h-46 object-cover object-center"/>
                  <img src="src/assets/4.JPG" alt="photo4" className="w-full h-46 object-cover object-center"/>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Song Page */}
      {!loading && song && (
        <div className="w-full h-screen flex items-center justify-center bg-white relative">
          <img
            src="src/assets/left.png"
            alt="back"
            className="absolute top-0 left-0 m-4 w-12 h-12 cursor-pointer"
            onClick={() => goToPage('page4')}
          />

          <img 
            src="src/assets/bg-meme.gif" 
            alt="song"
            className="absolute w-auto h-90"
          />

          <audio 
            src="src/assets/bd.mp3"
            autoPlay 
            loop
          ></audio>
        </div>
      )}
    </div>
  )
}

export default App
