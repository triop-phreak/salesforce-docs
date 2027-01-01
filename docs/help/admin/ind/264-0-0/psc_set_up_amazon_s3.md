---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37d87f0a1d81136528483b74cf167e295dd705b50948adcf0218e61e636b8103
title: Set Up Amazon S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_amazon_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_amazon_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4de961b52e007ccfbbf7acc55a01577309d59d5f862eaf4cf0d2079c919f7120
description: Before you set up Salesforce connection to Amazon S3, make sure that you complete the required setup on Amazon S3.
products:
  - Public Sector
release: "264"
---
# Set Up Amazon S3

Before you set up Salesforce connection to Amazon S3, make sure that you complete the required setup on Amazon S3.

- Make sure you understand Amazon S3. For more information, see [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html).
- Set up Amazon S3. See [Getting started with Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html).
- Create the Amazon S3 bucket that you want to connect to, if doesn’t already exist. See [AWS Documentation: Working with buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/creating-buckets-s3.html).
- To allow requests from the Salesforce org and Experience Cloud sites to the S3 buckets, specify the org domain (hostname or Origin) in the CORS section of the S3 bucket.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)
    
    Tip Use the org domain name found in your browser's address bar URL.
    
    Here’s a sample CORS JSON that allows accessing files from and uploading files to Amazon S3 buckets:
    
    ```
    
    [
        {
            "AllowedHeaders": [
                "*"
            ],
            "AllowedMethods": [
                "GET",
                "HEAD",
                "POST",
                "PUT"
            ],
            "AllowedOrigins": [
                "<hostname>”
            ],
            "ExposeHeaders": [
                "ETag",
                "Access-Control-Allow-Origin"
            ]
        }
    ]
    ```
    
    Where, <hostname> is your Salesforce org domain, such as https://company1.force.com/.
    
    For more information, see [Configuring CORS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/enabling-cors-examples.html).
- Depending on your use case, create the required users and roles on AWS to connect to the S3 bucket. In AWS, for users to gain access to AWS resources, add IAM policies to roles. Users can then assume the roles.
    - Create IAM users. See [Create an IAM user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users_create.html) or [create a IAM group](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups_create.html).
    - Create access keys for the users. See [Create new access keys for an IAM user](https://docs.aws.amazon.com/keyspaces/latest/devguide/create.keypair.html).
    - Create roles. See [Creating a new IAM role](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/create_role.html).
    - Assign roles to users. See [Trust relationship for an IAM role](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/edit_trust.html).
        
        Sample user JSON:
        
        ```
        {
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Effect": "Allow",
                    "Principal": {
                        "AWS": "user/AUser1"
                    },
                    "Action": "sts:AssumeRole"
                }
            ]
        }
        ```
        
        Where, user/AUser1 is the user ARN value.
    - Create IAM policies. See [Identity-based policies for Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security_iam_id-based-policy-examples.html).
        
        Sample policy JSON to grant access to search files from and upload files to the ‘evidences’ S3 bucket and its subfolders:
        
        ```
        {
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Sid": "AccessFromOrgToBucket",
                    "Effect": "Allow",
                    "Action": [
                        "s3:GetObject",
                        "s3:PutObject",
                        "s3:ListBucket",
                        "s3:GetObjectTagging"
                    ],
                    "Resource": [
                        "arn:aws:s3:::evidences",
                        "arn:aws:s3:::evidences/*"
                    ]
                }
        ```
        
        See [Identity and Access Management for Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-iam.html).
- After setting up Amazon S3, note these details for your Salesforce setup:
    - Amazon account ID. For example, 296062575494
    - Region
    - S3 Bucket URL in this format: `https://<bucketname>.s3.<region>.amazonaws.com`. For example, `https://evidences-user2.s3.us-west-2.amazonaws.com`
    - For each user:
        - Access key
        - Secret access key
        - User ARN. For example, `user/AUser1`

#### See Also

- [External Documentation: Organizing, listing, and working with your objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/organizing-objects.html)