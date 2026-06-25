import './App.css'


function App() {

  return (
    <>
      <section className="page">
        <div className="title">
          <h1>We release interesting articles about technology</h1>
        </div>
        <div className='spacebar'>
          <img className="spacebar" src="/Seperator.svg" />
        </div>
        <div className="content">
          <div className="content1">
            <img className="img1" src="/photo_1.png" />
            <div className='subcontent'>
              <h2> Unlocking the Power of Cloud Computing: A Guide to Scalable Solutions </h2>
              <h3> November 12, 2024 </h3>
            </div>
          </div>
          <div className="content2">

            <img className="img2" src="/photo_3.png" />
            <div className='subcontent'>
              <h2> The Future of AI: How Machine Learning is Revolutionizing Industries </h2>
              <h3> November 12, 2024 </h3>
            </div>
          </div>
          <div className="content3">
            <img className="img3" src="/photo_2.png" />
            <div className='subcontent'>
              <h2> The Impact of 5G on Business: How Faster Networks are Transforming the Way We Work </h2>
              <h3> November 12, 2024 </h3>
            </div>
          </div>
        </div>

      </section>
    </>
  )
}

export default App
