---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40fcdf55624fbf2b94b29ebbe3b4e04790173a9c4b1615d314a77a1b03c3672c
title: Create Access Key and Secret
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-accesscred.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-accesscred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba6103f112b53a65754a2f6919ca256bfef111d7c518c4d1d74365739a22ce2
products:
  - Loyalty Management
---

# Create Access Key and Secret

After you create an IAM user, create an access key for the user and download the access key and secret. Use the access keys and secrets to authenticate and authorize programmatic access to AWS resources.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **IAM**.

3.  From the navigation menu, click **Users**.

4.  Select the user that you created.

5.  Under Summary, click **Create access key**.

6.  Select **Application running outside AWS**, and then click **Next**.

7.  Enter a description to define the purpose of the key, and then click **Create access key**.

8.  To ensure that you don’t lose the access credentials, download the CSV file that contains the access key and secret.


