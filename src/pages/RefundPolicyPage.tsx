import React from 'react';
import { CreditCard, AlertCircle } from 'lucide-react';

const RefundPolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <CreditCard className="w-16 h-16" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center">Refund Policy</h1>
          <p className="text-xl text-center mt-4 text-blue-100">
            Effective Date: {new Date().getFullYear()}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Welcome to The Trade Learnify</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to https://thetradelearnify.com/! We are committed to maintaining transparency in our refund process. Please review the policy below to understand the terms and conditions related to refunds.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Admission Fee & Registration Fee</h2>
            <div className="bg-red-50 border-l-4 border-red-500 p-8 mb-6 rounded-r-lg">
              <div className="flex items-start">
                <AlertCircle className="text-red-500 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-gray-800 font-bold text-lg mb-3">
                    Important: The admission fee is non-refundable under any circumstances.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Admission is considered confirmed upon payment through cash, EMI down payment, partial payment, or any other approved method.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Cancellation by The Trade Learnify</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Trade Learnify reserves the right to cancel or arrange an alternative date for the webinar conducted online or online course.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Full Payment Refund Policy</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-8 mb-6 rounded-r-lg">
              <p className="text-gray-800 font-semibold text-lg">
                There will be no refund issued after the complete full payment of the course fees.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Payment Terms</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-6 py-4">
                <h3 className="font-bold text-gray-900 mb-2">Price Confirmation</h3>
                <p className="text-gray-700 leading-relaxed">
                  The price payable for the webinar or course shall be the list price of The Trade Learnify at the Confirmation Date unless otherwise stated.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-6 py-4">
                <h3 className="font-bold text-gray-900 mb-2">Price Changes</h3>
                <p className="text-gray-700 leading-relaxed">
                  The Trade Learnify reserves the right to increase the price from that advertised on the Academy's website or in other forms at their discretion and for any reason prior to the course commencement. If you have made payment of the previously advertised price then you will be informed about such an increase in the prices and you will be at liberty to choose whether or not you wish to continue with the same program. The Trade Learnify shall be at its complete discretion with regard to refunds in such scenario.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-6 py-4">
                <h3 className="font-bold text-gray-900 mb-2">Taxes</h3>
                <p className="text-gray-700 leading-relaxed">
                  All prices are exclusive/inclusive of applicable taxes, and this will be charged at the appropriate rate.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-6 py-4">
                <h3 className="font-bold text-gray-900 mb-2">Payment Method</h3>
                <p className="text-gray-700 leading-relaxed">
                  The Trade Learnify does not provide any installment payment of the webinar or online course to the User. All the payments are to be paid at once.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The payment contract automatically ends when the User has completed the access of the webinar he has paid for. The Trade Learnify reserves the right, in its sole discretion, to refuse, suspend, restrict or terminate your access to the Services, or any portion thereof, without notice and for any reason or no reason.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Claims Limitation</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Regardless of any statute or law to the contrary, any claim or cause of action arising out of or related to use of the Services or these Terms and Conditions must be filed within six months after such claim or cause of action arose or will be forever barred.
            </p>
          </section>

          <section className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Summary</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Admission fees are non-refundable under any circumstances</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>No refund after complete full payment of course fees</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>All payments must be made in full, no installments available</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>The Trade Learnify reserves the right to modify prices and terms</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyPage;
