---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a71407a77fa44154079e38759a95ac7d553735fd66ca8ad09b59267ae9dd73a
title: Create a Named Credential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-create-namedcred.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-create-namedcred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dd818671061ab2be6f24e55b521626b37b77dde0f8734efc8c87b54e1fa1088
products:
  - Loyalty Management
---

# Create a Named Credential

Connect Amazon Web Services (AWS) with the Loyalty Management Receipt Scanner Kit unlocked package. Make callout requests to AWS from Salesforce after a receipt is uploaded. The AnalyzeExpense API then scans the receipts to analyze and interpret the information from the receipt.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

|User Permissions Needed| |
|-----------------------|--|
|To view named credentials:|View Setup and Configuration|
|To create, edit, or delete named credentials:|Manage Named Credentials OR Customize Applications|

1.  From Setup, in the Quick Find box, enter `Named`, and then select **Named Credentials**.

2.  From the dropdown, select **New Legacy**.

3.  Enter these details:

    -   Label: Enter a name for the legacy named credential that’s shown in your org.
    -   Name: Enter a unique identifier that’s used to refer to this legacy-named credential from callout definitions and through the API.
    -   URL: Enter `https://textract.[REGION].amazonaws.com`. For example, `https://textract.ap-south-1.amazonaws.com/`.
4.  Select **Named Principal** as the identity type.

5.  Select **AWS Signature Version 4** as the authentication protocol, and enter these details from the CSV file that’s downloaded from AWS: 

    -   AWS Access Key ID: Enter the access key ID. For example, `AKIAQ********4NE****`.
    -   Access Secret: Enter the secret access key. For example, `51rC7gCfPF+*************+************+jS`
    -   AWS Region: Enter the region that you selected in AWS. For example, `ap-south-1`.
    -   AWS Service: Enter `textract` as the AWS service.
6.  Save your changes.


