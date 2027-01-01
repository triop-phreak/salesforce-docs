---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0990a0fd2ca636333a5e88b17e61d509273828d317076eaa06f38b8f07b52e8a
title: Export Archive Data to Your Amazon S3 Bucket on Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_export_to_s3_hyperforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_s3_hyperforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e39ec44ecf47ffb71f4155c994bcc2578fe1f387ae9b9138e3411195a30716db
description: Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Export Archive Data to Your Amazon S3 Bucket on Hyperforce

Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.

Before you export, complete these tasks.

- Create an S3 bucket in your AWS account.
- Get the 12-digit ID of the AWS account that owns the bucket.
- Make sure that you have the Archive Enable Export permission, which is in the Archive Admin permission set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important After Archive exports data to your S3 bucket, you're responsible for the security of that bucket.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note On Hyperforce, you can't select specific objects to export. For more information, see [Hyperforce Infrastructure in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_hyperforce_infrastructure.htm&release=264.0.0&type=5 "Your Archive region—not your Salesforce org's Hyperforce status—determines whether Archive uses an authenticated user or the Platform Integration User (PIU), and which setup, security, and import and export options you see.").

1. On the Home page, click the Export icon.
2. Select **Export to S3**.
3. Click **Next**.
4. Enter the bucket details.
    
    - For **S3 Bucket Path**, enter the path to your bucket and folder.
    - For **AWS Region**, select the region where your bucket is located.
    - For **Account ID**, enter the 12-digit ID of the AWS account that owns the bucket.
5. Optionally, to export new data daily, select **Export new data automatically**.
    
    Archive runs a daily incremental export that sends only data added since the last export. For more information, see [Archive Incremental Export](https://help.salesforce.com/s/articleView?id=xcloud.archive_incremental_export.htm&release=264.0.0&type=5 "Incremental exports to an Amazon S3 bucket send only data archived since your last export, instead of the entire dataset from the Archive app every time. They run daily and send CSV files that include attachments.").
6. Click **Next**.
7. Copy the **S3 Bucket Policy**, and add it to your bucket in AWS.
8. If your bucket is encrypted, then select **My bucket is encrypted with an AWS Key Management Service (KMS) key**. Copy the **KMS Key Policy**, and add it to your key in AWS.
9. Click **Test Connection**.
    
    When the status is **Active connection**, continue to the next step. If the test fails, then Archive shows one of these messages. Fix the problem, and then click **Test Connection** again.
    
    - "We couldn't connect to your bucket." Check that the S3 Bucket Path, AWS Region, and Account ID are correct, and that you added the S3 Bucket Policy in AWS.
    - "We couldn't use your KMS key to connect to your bucket." Check that you added the KMS Key Policy in AWS.
10. Click **Save & Export**.
11. Click **Got It**.
    
    The export can take some time. To check its progress, go to the **Activities** tab.