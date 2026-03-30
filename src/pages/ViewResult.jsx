import React, { useState } from "react";

const ViewResult = () => {
    const [pin, setPin] = useState( "" );
    const [term, setTerm] = useState( "" );
    const [className, setClassName] = useState( "" );
    const [usageCount, setUsageCount] = useState( 0 );
    const [resultVisible, setResultVisible] = useState( false );

    const handleShowResult = () => {
        if ( pin.length !== 12 ) {
            alert( "PIN must be exactly 12 digits" );
            return;
        }

        if ( !term || !className ) {
            alert( "Please select term and class" );
            return;
        }

        if ( usageCount >= 3 ) {
            alert( "This PIN has reached its maximum usage limit (3 times)" );
            return;
        }

        setUsageCount( ( prev ) => prev + 1 );
        setResultVisible( true );
    };

    return (
        <div className="max-w-3xl mx-auto p-6">

            {/* TITLE + WRITE-UP */}
            <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold mb-2">View Student Result</h1>
                <p className="text-gray-600 text-sm">
                    Please enter your 12-digit result PIN, select the appropriate term and class,
                    then click "Show Result" to view the student’s academic performance.
                    Each PIN can only be used up to 3 times.
                </p>
            </div>

            {/* FORM */}
            <div className="bg-white shadow rounded-lg p-6 space-y-4">

                {/* PIN */}
                <div className="grid grid-cols-2 gap-x-2">
                    {/* CLASS */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Select Class</label>
                        <select
                            value={className}
                            onChange={( e ) => setClassName( e.target.value )}
                            className="w-full border p-2 rounded"
                        >
                            <option value="">-- Select Class --</option>
                            <option value="JSS1">JSS1</option>
                            <option value="JSS2">JSS2</option>
                            <option value="JSS3">JSS3</option>
                            <option value="SS1">SS1</option>
                            <option value="SS2">SS2</option>
                            <option value="SS3">SS3</option>
                        </select>
                    </div>

                    {/* TERM */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700 ">Select Term</label>
                        <select
                            value={term}
                            onChange={( e ) => setTerm( e.target.value )}
                            className="w-full border p-2 rounded"
                        >
                            <option value="" className="text-gray-700">-- Select Term --</option>
                            <option value="First">First Term</option>
                            <option value="Second">Second Term</option>
                            <option value="Third">Third Term</option>
                        </select>
                    </div>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">
                        Enter 12-digit PIN
                    </label>
                    <input
                        type="text"
                        value={pin}
                        maxLength={12}
                        onChange={( e ) => setPin( e.target.value.replace( /\D/g, "" ) )}
                        placeholder="Enter PIN"
                        className="w-full border p-2 rounded"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Usage: {usageCount}/3
                    </p>
                </div>
                {/* BUTTON */}
                <button
                    onClick={handleShowResult}
                    className="w-full bg-yellow-600 text-white py-2 rounded hover:bg-yellow-400 cursor-pointer"
                >
                    Show Result
                </button>
            </div>

            {/* RESULT PREVIEW */}
            {resultVisible && (
                <div className="mt-6 bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold mb-4">Result Preview</h2>

                    <p><strong>PIN:</strong> {pin}</p>
                    <p><strong>Term:</strong> {term}</p>
                    <p><strong>Class:</strong> {className}</p>

                    <div className="mt-4 text-green-600 font-semibold">
                        (Student result will display here)
                    </div>
                </div>
            )}

            {/* STEPS */}
            <div className="mt-8 bg-gray-50 p-4 rounded-lg text-sm">
                <h3 className="font-semibold mb-2">Steps to View Result:</h3>
                <ol className="list-decimal pl-5 space-y-1 text-gray-700">
                    <li>Enter your 12-digit result PIN.</li>
                    <li>Select the appropriate term.</li>
                    <li>Select the student’s class.</li>
                    <li>Click the "Show Result" button.</li>
                    <li>Your result will be displayed below.</li>
                    <li>Note: Each PIN can only be used 3 times.</li>
                </ol>
            </div>

        </div>
    );
};

export default ViewResult;