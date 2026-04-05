// Step 1: Import the AWS SDK
const AWS = require("aws-sdk");

// Step 2: Initialize the S3 client
const s3 = new AWS.S3({
  region: "us-east-2", // Make sure this matches your bucket region
});

// Step 3: Define the S3 bucket name
const bucketName = "homeworkapril5"; // Your bucket name

// Step 4: Function to delete a file from S3
async function deleteFile(objectName) {
  const params = {
    Bucket: bucketName,
    Key: objectName, // File name in S3
  };

  try {
    await s3.deleteObject(params).promise();
    console.log(`✅ File "${objectName}" deleted from "${bucketName}".`);
  } catch (err) {
    console.error(`❌ Error deleting file:`, err);
  }
}

// Step 5: Run the delete function
(async () => {
  await deleteFile("test-upload.txt"); // <-- your test file
})();
