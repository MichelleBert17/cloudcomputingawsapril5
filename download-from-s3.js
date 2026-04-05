// Step 1: Import the AWS SDK and fs (file system module)
const AWS = require("aws-sdk");
const fs = require("fs");

// Step 2: Initialize the S3 client
const s3 = new AWS.S3({
  region: "us-east-2", // Match your bucket region
});

// Step 3: Define the S3 bucket name
const bucketName = "homeworkapril5"; // Your bucket

// Step 4: Function to retrieve (download) a file from S3
async function retrieveFile(objectName, fileName = null) {
  if (!fileName) {
    fileName = objectName; // default name if none provided
  }

  const params = {
    Bucket: bucketName,
    Key: objectName,
  };

  try {
    const data = await s3.getObject(params).promise();

    // Save file locally
    fs.writeFileSync(fileName, data.Body);

    console.log(`✅ File "${objectName}" downloaded as "${fileName}".`);
  } catch (err) {
    console.error(`❌ Error retrieving file:`, err);
  }
}

// Step 5: Run the function
(async () => {
  await retrieveFile("test-upload.txt", "downloaded-test-upload.txt");
})();
