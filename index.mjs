import { S3Client, PutObjectCommand, S3 } from "@aws-sdk/client-s3";
const S3Clent = new S3Client();

export const handler = async (event) => {
  try {
    const bucketName = process.env.RECEIPT_BUCKET;
    if (!bucketName) {
      throw new Error("no buket name found ");
    }
    const reciptContent = `OrderID: ${event.order_id}\nAmount: $${event.amount.toFixed(2)}\nItem: ${event.item}`;
      const key = `receipts/${event.order_id}.txt`;
      await uploadReceiptToS3(bucketName,reciptContent,key)
  } catch (err) {}
};


async function uploadReceiptToS3(bucketName, key, receiptContent) {
    try {
        const command = new PutObjectCommand({
            Bucket: bucketName,
            Key: key,
            Body:receiptContent
        })
        await S3Clent.send(command)
    } catch (err) {
        throw new Error("faild to upload ")
    }
}