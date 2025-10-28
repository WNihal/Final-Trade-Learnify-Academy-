import React from 'react';
import { FileText, AlertTriangle, Scale } from 'lucide-react';

const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <FileText className="w-16 h-16" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center">Terms & Conditions</h1>
          <p className="text-xl text-center mt-4 text-gray-300">
            Effective Date: {new Date().getFullYear()}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Terms of Use</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Please read these terms and conditions of use (these "Terms of Use", "Disclaimer", "Privacy Policy" & "Refund Policies") carefully. By accessing or using the https://thetradelearnify.com/ domain, any subdomain of this website (the "Website"), Creative Invites, Creative Studios and other services hosted by or on behalf of The Trade Learnify or its affiliated companies (including without limitation the Website, collectively, the "Services"), you agree that you have read, understand and agree to comply with and be bound by these Terms and Conditions.
            </p>
            <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-6 rounded-r-lg">
              <div className="flex items-start">
                <AlertTriangle className="text-red-500 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-gray-800 font-semibold">
                    If you do not agree to abide by these terms and conditions, immediately discontinue your access to and use of the services. Any breach of these terms and conditions immediately terminates your right to access and use the services and all rights and licenses granted to you by these terms and conditions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Restrictions & Use of Services</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The following restrictions apply to your use of the Services:
            </p>
            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="text-green-600 mr-3 font-bold mt-1">•</span>
                <span>You will not engage in any activity related to the Services that is contrary to applicable law, regulation or the terms of any agreements you have with The Trade Learnify</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3 font-bold mt-1">•</span>
                <span>You will not commercially exploit any part of the Services, except as expressly permitted by The Trade Learnify</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3 font-bold mt-1">•</span>
                <span>All information and materials contained in the Services are owned and controlled by The Trade Learnify. You may not use, modify, copy, distribute, frame, reproduce, republish, download, scrape, publicly display, publicly perform, post, transmit, sell or otherwise exploit any intellectual property without prior written permission</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Prohibited Activities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              When accessing or using the Services, you are strictly prohibited from:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-red-500 pl-6 py-3">
                <p className="text-gray-700 leading-relaxed">
                  Writing any unsolicited communications or social media reviews or defamatory statements or advertising not expressly authorized by The Trade Learnify in writing
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-6 py-3">
                <p className="text-gray-700 leading-relaxed">
                  Uploading any material that contains software viruses, worms, or any other computer code, files or programs designed to interrupt, destroy or limit functionality
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-6 py-3">
                <p className="text-gray-700 leading-relaxed">
                  Using the Services to impersonate any person or entity, or falsely state or otherwise misrepresent yourself, your age or your affiliation with a person or entity
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-6 py-3">
                <p className="text-gray-700 leading-relaxed">
                  Instigating or encouraging others to commit illegal activities or cause injury or property damage to any person
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-6 py-3">
                <p className="text-gray-700 leading-relaxed">
                  Intentionally or unintentionally violating any applicable local, state, national or international law
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Third-Party Sites</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms and Conditions only relate to your use of the Services and do not relate to any other website or Internet-based services, including websites to which the Services may link ("Third-Party Sites").
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We are not responsible or liable for any content, advertising, products, services, information or other materials on or available on Third-Party Sites. We have no control over Third-Party Sites, their content or their terms of use.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Trade Learnify reserves the right, in its sole discretion, to refuse, suspend, restrict or terminate your access to the Services, or any portion thereof, without notice and for any reason or no reason. The Trade Learnify has the right to suspend or terminate your access to all or part of the Services:
            </p>
            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="text-gray-600 mr-3">→</span>
                <span>At the request of law enforcement or other government agencies</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-3">→</span>
                <span>If the Services are discontinued or materially modified</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-3">→</span>
                <span>Upon the occurrence of any technical or security issues or problems</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-3">→</span>
                <span>If you engage in any conduct that violates any provision of these Terms and Conditions</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-3">→</span>
                <span className="font-semibold">If we notice that you are directly or indirectly involved in or running the same business as we have (such as training institute, selling of stock market-related courses)</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Intellectual Property Protection</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-8 mb-6 rounded-r-lg">
              <p className="text-gray-800 font-bold text-lg mb-3">
                Course Content Protection:
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you are found reproducing our course content, or selling our strategy by recording or sharing, you must be liable for lawsuit and a compensation of 1.5 Lakh.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Disclaimer of Warranties</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The services, including the website and the content, are provided "as is" and without warranties of any kind, either express or implied. To the fullest extent permissible pursuant to applicable law, The Trade Learnify disclaims all warranties, express or implied, including, without limitation, implied warranties of title, non-infringement, accuracy, merchantability and fitness for a particular purpose.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Trade Learnify does not warrant that:
            </p>
            <ul className="space-y-2 text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="text-gray-400 mr-3">▸</span>
                <span>The services or content will meet your requirements or be available at any time</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3">▸</span>
                <span>The services or content will be accurate, secure, useful, timely, informational, uninterrupted or error-free</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3">▸</span>
                <span>Defects or errors will be corrected</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3">▸</span>
                <span>The services are free of viruses or other potentially harmful components</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In no event shall any released entity be liable to you or to any third party for any loss of use, revenue or profit or loss of data or diminution in value, or for any consequential, incidental, indirect, exemplary, special or punitive damages.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The total liability of The Trade Learnify towards you in respect of all other losses arising under or in connection with these terms and conditions will not exceed an amount equal to the course fees payable by the User.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Indemnification</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You agree to indemnify and hold The Trade Learnify harmless from and against any loss, liability, claim, demand, damages, costs and expenses, including reasonable attorneys' fees, arising out of or in connection with:
            </p>
            <ul className="space-y-2 text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="text-green-600 mr-3">①</span>
                <span>Your use of the Services other than in accordance with these Terms and Conditions</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3">②</span>
                <span>Your conduct, acts and omissions in connection with the Services which breach these Terms and Conditions</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3">③</span>
                <span>Any dispute related to the Services between you and one or more users of the Services</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-3">④</span>
                <span>Your violation of any law or regulation or the rights of any third party, including intellectual property rights</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Scale className="mr-3 text-gray-700" size={32} />
              9. Dispute Resolution & Jurisdiction
            </h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-lg">
              <p className="text-gray-700 leading-relaxed mb-4">
                Any dispute, controversy or claims arising out of or relating to this Agreement shall be settled by arbitration in accordance with the provisions of the Indian Arbitration and Conciliation Act, 1996 as amended.
              </p>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold">Key Points:</p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>The place of arbitration shall be at Nagpur</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>The arbitral procedure shall be conducted in English</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>The procedural law shall be Indian law</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>Courts at Nagpur, India shall have exclusive jurisdiction</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Miscellaneous</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms and Conditions, which includes the Privacy Policy and Disclaimer, represent the entire agreement between you and The Trade Learnify relating to your right to access and use the Services.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If any provision of these Terms and Conditions is found to be invalid, unlawful, void or for any reason unenforceable, then that provision shall be deemed severable from these Terms and Conditions and shall not affect the validity and enforceability of any remaining provisions.
            </p>
          </section>

          <section className="bg-gray-50 border-l-4 border-gray-700 p-8 rounded-r-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions or complaints concerning these Terms and Conditions, please contact us at:
            </p>
            <a
              href="mailto:thetradelearnify@gmail.com"
              className="text-green-600 hover:text-green-700 font-semibold text-lg"
            >
              thetradelearnify@gmail.com
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsPage;
