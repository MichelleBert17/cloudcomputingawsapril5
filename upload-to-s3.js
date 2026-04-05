// Step 1: Import the AWS SDK and fs (file system module)
const AWS = require("aws-sdk");
const fs = require("fs");

// Step 2: Initialize the S3 client
const s3 = new AWS.S3({
  region: "us-east-2", // Match your bucket region
});

// Step 3: Define the S3 bucket name
const bucketName = "homeworkapril5"; // Your bucket

// Step 4: Function to upload a file to S3
async function uploadFile(fileName, objectName = null) {
  if (!objectName) {
    objectName = fileName; // default = same name
  }

  // Read file from your computer
  const fileContent = fs.readFileSync(fileName);

  const params = {
    Bucket: bucketName,
    Key: objectName,
    Body: fileContent,
  };

  try {
    await s3.upload(params).promise();
    console.log(
      `✅ File "${fileName}" uploaded to "${bucketName}/${objectName}".`,
    );
  } catch (err) {
    console.error(`❌ Error uploading file:`, err);
  }
}

// Step 5: Run the upload
(async () => {
  await uploadFile("test-upload.txt"); // <-- your test file
})();
