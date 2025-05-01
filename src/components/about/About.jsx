import React from 'react'
import Img2 from '../../assets/img2.png';

export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src={Img2}
                            alt="image"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                        Health Connect is a platform designed to connect hospitals with available organ donors. 
        Our mission is to streamline the process and make it easier for hospitals to find the organs 
        they need to save lives.
                        </h2>
                        <p className="mt-6 text-gray-600">
                        Life-Saving Organ Availability<br></br>
                        Real-time organ availability. Every second counts.<br></br>
                        Know when and where organs are available, and take action fast.
                        </p>
                        <p className="mt-4 text-gray-600">
                        Trust in Transparency.<br></br>
                        We provide clear, real-time updates on organ status across hospitals.<br></br>
                        Your Lifeline Awaits
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
  }