"use client";
import { useState } from "react";
import Modal from "@/app/components/modal";
import CustomButton from "@/app/components/button";
import { 
  ExclamationTriangleIcon,
  InformationCircleIcon
} from "@heroicons/react/24/outline";

export default function TermsModal({ isOpen, onClose, showClose = true }) {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [gdprAccepted, setGdprAccepted] = useState(false);

  const handleAcceptTerms = () => {
    if (termsAccepted && gdprAccepted) {
      // ❗ OPTIONAL: Change 'template' to your project name for localStorage key
      localStorage.setItem('template-terms-accepted', new Date().toISOString());
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} showClose={showClose}>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Terms and Disclaimer Section */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Terms of Use & Privacy Notice</h2>
          
          <div className="mb-4 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-1 flex-shrink-0" />
              <div className="text-sm text-left pt-1">
                <p className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Important Disclaimer</p>
                <p className="text-gray-600 dark:text-gray-300">
                  This application provides web services and functionality. Use at your own risk. 
                  We bear no responsibility for any outcomes or consequences arising from the use of this service. 
                  Always verify information and use your own judgment when making decisions.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <InformationCircleIcon className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-1 flex-shrink-0" />
              <div className="text-sm text-left pt-1">
                <p className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Data Processing Notice</p>
                <p className="text-gray-600 dark:text-gray-300">
                  This service processes user data to provide functionality. Your information 
                  may be stored and processed according to our privacy policies. 
                  Please avoid sharing sensitive personal information.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Consent Checkboxes */}
        <div className="space-y-4 mb-6">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-500 rounded focus:ring-gray-500 dark:focus:ring-gray-400 focus:ring-2"
            />
            <span className="text-sm text-gray-900 dark:text-gray-100">
              I agree to the Terms of Service and acknowledge the limitations and disclaimers stated above. 
              I understand this service is provided as-is.
            </span>
          </label>

          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={gdprAccepted}
              onChange={(e) => setGdprAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-500 rounded focus:ring-gray-500 dark:focus:ring-gray-400 focus:ring-2"
            />
            <span className="text-sm text-gray-900 dark:text-gray-100">
              I consent to the processing of my data as described above and understand that my information 
              will be processed by this service to provide the requested functionality.
            </span>
          </label>
        </div>

        {/* Accept Button */}
        <div className="text-center">
          <CustomButton
            text={termsAccepted && gdprAccepted ? "Accept & Continue" : "Please accept terms to continue"}
            callBack={handleAcceptTerms}
            disabled={!termsAccepted || !gdprAccepted}
          />
        </div>
      </div>
    </Modal>
  );
}