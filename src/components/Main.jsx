import React from 'react';
import Icon1 from '../assets/icon1.png';
import Icon2 from '../assets/icon2.png';
import Icon3 from '../assets/icon3.png';
import Icon4 from '../assets/icon4.png';
import img from '../assets/img.jpg';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import ThePoplar from '../assets/ThePoplar.jpg'

const Main = () => {
  const icons = [
    {
      id: 1,
      Image: Icon1,
      title: 'Next day as standard',
      description:
        'Order before 3pm and get your order the next day as standard',
    },
    {
      id: 2,
      Image: Icon2,
      title: 'Made by true artisans',
      description:
        'Hand-crafted goods made with love, care, and attention to detail',
    },
    {
      id: 3,
      Image: Icon3,
      title: 'Unbeatable prices',
      description:
        'We work directly with suppliers to offer the best prices to you',
    },
    {
      id: 4,
      Image: Icon4,
      title: 'Recycled packaging',
      description:
        'All our packaging is made from recycled and sustainable materials',
    },
  ];

  const Ceramics = [
    {
      id: 1,
      Image: img,
      title: 'The Dandy chair',
      price: '£250'
    },
    {
      id: 2,
      Image: img2,
      title: 'Rustic Vase Set',
      price: '£155'
    },
    {
      id: 3,
      Image: img3,
      title: 'The Silky Vase',
      price: '£125'
    },
    {
      id: 4,
      Image: img4,
      title: 'The Lucy Lamp',
      price: '399'
    }
  ]

  return (
    <main>
      <h1 className="text-2xl text-center text-[#2A254B] mt-[100px]">
        What makes our brand different
      </h1>
      <div className="flex justify-around items-center mt-[50px] gap-6">
        {icons.map((icon) => (
          <div
            key={icon.id}
            className="flex flex-col max-w-[250px] space-y-3"
          >
            <img
              src={icon.Image}
              alt={icon.title}
              className="w-[25px] h-[25px]"
            />
            <h2 className="text-xl text-[#2A254B] font-semibold">
              {icon.title}
            </h2>
            <p className="text-[#726E8D] text-sm">{icon.description}</p>
          </div>
        ))}
      </div>

      <h2 className='text-2xl ml-[50px] text-[#2A254B] mt-[100px]'>New ceramics</h2>

      <div className="flex justify-around items-center mt-[50px] gap-6">
        {Ceramics.map((item) => (
          <div
            key={item.id}
            className="flex flex-col max-w-[250px] space-y-3"
          >
            <img
              src={item.Image}
              alt={item.title}
              className="w-[300px] h-[350px]"
            />
            <h2 className="text-x text-[#2A254B] font-semibold cursor-context-menu">
              {item.title}
            </h2>
            <p className="text-[#726E8D] text-sm cursor-context-menu">{item.price}</p>
          </div>
        ))}
      </div>

      <button className='bg-[#F9F9F9] text-black p-4 ml-[650px]'>View collection</button>

        <h2 className='text-2xl text-[#2A254B] mt-[100px] p-5 ml-[30px]'>Our popular products</h2>
      <div className="flex justify-around items-center">

        <div className="flex flex-col ml-[50px]">
          <img src={ThePoplar} alt="The Poplar" className="w-[90vh] h-[350px]" />
          <h2 className="text-xl text-[#2A254B] font-semibold">The Poplar</h2>
          <p className="text-[#726E8D] text-sm">£199</p>
        </div>

        <div className="flex flex-col ml-[50px]">
          <img src={img} alt="The Poplar" className="w-[300px] h-[350px]" />
          <h2 className="text-xl text-[#2A254B] font-semibold">The Dandy chair</h2>
          <p className="text-[#726E8D] text-sm">£250</p>
        </div>

        <div className="flex flex-col ml-[50px]">
          <img src={img2} alt="The Poplar" className="w-[300px] h-[350px]" />
          <h2 className="text-xl text-[#2A254B] font-semibold">The Silky Vase</h2>
          <p className="text-[#726E8D] text-sm">£250</p>
        </div>
      </div>

      <button className='bg-[#F9F9F9] text-black p-4 ml-[650px] mt-5'>View collection</button>
    </main>
  );
};

export default Main;
