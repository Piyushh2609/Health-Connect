import React from 'react';
import Img2 from '../../assets/img2.png';

export default function About() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 xl:px-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-5/12">
            <img
              src={Img2}
              alt="Health Connect platform"
              
              className="rounded-lg shadow-lg object-cover w-full max-h-96"
            />
          </div>
          <div className="md:w-7/12">
            {/* Card container with hover effect */}
            <div
              className="
                bg-white rounded-xl shadow-xl p-10
                transition-transform transform
                hover:-translate-y-2 hover:shadow-2xl
                border-2 border-transparent hover:border-indigo-500
                cursor-pointer
              "
            >
              <h2 className="text-3xl md:text-2xl font-extrabold text-gray-900 leading-tight">
                Health Connect is a platform designed to connect hospitals with available organ donors.
                Our mission is to streamline the process and make it easier for hospitals to find the organs
                they need to save lives.
              </h2>

              <div className="mt-8 space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  <span className="font-semibold text-indigo-600">Life-Saving Organ Availability:</span> <br />
                  Real-time organ availability. Every second counts.
                  Know when and where organs are available, and take action fast.
                </p>

                <p>
                  <span className="font-semibold text-indigo-600">Trust in Transparency:</span> <br />
                  We provide clear, real-time updates on organ status across hospitals.
                  Your Lifeline Awaits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
