---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a97b833e0c645eb3296f8f39566b64b70863656bee7a6e6a8814491dd394773
title: Create an IAM Role
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-iamrole.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iamrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81802d02d7506c27eb8dfb5dcb2f7064c475091d0c2ac8688a17c454d5a39f1e
products:
  - Loyalty Management
---

# Create an IAM Role

Create your Identity and Access Management (IAM) role to control the access to your Amazon S3 bucket. The IAM role ensures the security and functioning of AWS resources.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **IAM**.

3.  From the navigation menu, click **Roles**.

4.  Click **Create role**.

5.  From the Service or use case dropdown list, select **API Gateway**, and then click **Next**.

6.  On the Add permissions page, click **Next**.

7.  Enter the role name and description, and then click **Create role**.


