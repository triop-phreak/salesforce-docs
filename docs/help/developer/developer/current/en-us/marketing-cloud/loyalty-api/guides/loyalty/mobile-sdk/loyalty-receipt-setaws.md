---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8d449570e3fc924347c4826f3c78f3bc0c43cc54b7f882f889646679cc2c24
title: Set Up Amazon Web Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-setaws.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-setaws.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db985f3e1a471552982d6d5dbe25eacb86d4a666337acec54f13aecaacfc39df
products:
  - Loyalty Management
---

# Set Up Amazon Web Services

To integrate the Loyalty Management Receipt Scanning Kit unlocked package with Amazon Web Services (AWS), create an S3 bucket that stores the receipt images, and create roles, policies, and users. Then, get the access key and secret ID to authenticate the access to AWS resources.

1.  [Create Your Amazon S3 Bucket](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-s3bucket.md)  


    Create a bucket to store your receipt images and any other data in AWS.

2.  [Create an IAM Role](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iamrole.md)  


    Create your Identity and Access Management (IAM) role to control the access to your Amazon S3 bucket. The IAM role ensures the security and functioning of AWS resources.

3.  [Attach a Policy to the IAM Role](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iampolicy.md)  


    After you create an Identity and Access Management (IAM) role for your S3 bucket, create a policy and attach the policy to the IAM role. Policies define the actions for IAM roles and users.

4.  [Get Your AWS ARN](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-awsarn.md)  


    After the Identity and Access Management (IAM) role is created, and a policy is attached to the role, you can copy the unique identifiers of AWS resources, Amazon Resource Names (ARN). Use the ARN when you create the API gateway.

5.  [Create an IAM User](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iamuser.md)  


    An Identity and Access Management (IAM) user manages the access and permissions for the users and applications within your AWS account. Create an IAM user and assign permissions to the IAM user to independently maintain security and access control in your AWS Management Console.

6.  [Create Access Key and Secret](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-accesscred.md)  


    After you create an IAM user, create an access key for the user and download the access key and secret. Use the access keys and secrets to authenticate and authorize programmatic access to AWS resources.

7.  [Create an API Gateway](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-apigateway.md)  


    Create an API Gateway that serves as an entry point for all incoming API requests.

8.  [Get the Invoke URL](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-deploychanges.md)  


    After you create the API and select a deployment stage, deploy the API so that members can upload their receipts and get loyalty points. This invoke URL is used to create the API Endpoint Details custom setting and represents the Remote Site URL for your AWS API Gateway endpoint.


