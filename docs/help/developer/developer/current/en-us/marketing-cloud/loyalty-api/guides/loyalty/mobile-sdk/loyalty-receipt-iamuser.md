---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1472d31b2de487d9202f85072a1e21a379e588ecd5893802d4b671d8bbd0f18
title: Create an IAM User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-iamuser.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iamuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d97a75ce243f5f274bde05172aa19c1646b5cbff85947f4ff7bfec5c016911a8
products:
  - Loyalty Management
---

# Create an IAM User

An Identity and Access Management (IAM) user manages the access and permissions for the users and applications within your AWS account. Create an IAM user and assign permissions to the IAM user to independently maintain security and access control in your AWS Management Console.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **IAM**.

3.  From the navigation menu, click **Users**.

4.  Click **Create user**.

5.  Enter a username, and then click **Next**.

6.  Under Permissions options, click **Attach policies directly**.

7.  Under Permissions policies, enter `textract`.

8.  Select **AmazonTextractFullAccess**, and find and select **AmazonS3ReadOnlyAccess**.

9.  Click **Next**.

10. Click **Create user**.


