---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31adce6868d9d402ed7108667538062ab975ac0a3f45607ea31816050691d52e
title: Add API Endpoint Details in Custom Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-addapiendpoint.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-addapiendpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d85229b72ab9fddcf3a278f1a4ac904a8badfb839787dcdaebad60c043983833
products:
  - Loyalty Management
---

# Add API Endpoint Details in Custom Setting

The Loyalty Management Receipt Scanner Kit unlocked package has a custom setting to store the API Gateway endpoint URL and bucket details from your Amazon Web Services (AWS) account.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

|User Permissions Needed| |
|-----------------------|--|
|To manage, create, edit, and delete custom settings:|Customize Application|

1.  In the Quick Find box, enter `custom settings`, and then select **Custom Settings**.

2.  Next to API Endpoint Details, click **Manage**.

3.  Click **New**.

4.  Enter these values.

    -   API Gateway Endpoint: From your AWS Account, enter the Invoke URL until the stage name.

        For example, if the Invoke URL is `https://baznrtuyv3.execute-api.us-east-2.amazonaws.com/abc`, where `abc` is the stage name, enter the endpoint URL as `https://baznrtuyv3.execute-api.us-east-2.amazonaws.com`.

    -   Bucket Name: From your AWS account, enter the S3 bucket name. 
    -   Select Disable Duplicate Check if you want members to submit the same receipt multiple times.
5.  Save your changes.

    The location of the endpoint is automatically selected.


