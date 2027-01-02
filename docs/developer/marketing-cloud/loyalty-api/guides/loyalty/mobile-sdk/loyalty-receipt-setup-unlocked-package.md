---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff4769a1a0e7ba69cfd37d7668e0e53753c8322441e05280aa39193bd99f5eac
title: Set Up Salesforce Org With Loyalty Management Receipt Scanner Kit Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-setup-unlocked-package.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-setup-unlocked-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58676001f6d6815538222924f0aefc373d87fd2504fb35c032c2e7af22aed8d
products:
  - Loyalty Management
---

# Set Up Salesforce Org With Loyalty Management Receipt Scanner Kit Unlocked Package

To ensure that members can submit their receipts by using their Loyalty Management mobile app and get rewarded for eligible receipt line items, install and set up the Loyalty Management Receipt Scanner Kit Unlocked Package in your Salesforce org. Before you install the unlocked package, ensure that you have a loyalty program already set up in your org.

1.  [Install the Loyalty Management Receipt Scanner Kit Unlocked Package](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-install-unlocked-pkg.md)  


    Install the Loyalty Management Receipt Scanner Kit unlocked package in the org that contains the loyalty program for members to upload their purchase receipts by using the Loyalty Management mobile app.

2.  [Assign Permission Set to Existing Users](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-assign-permsets-existing-user.md)  


    After admins install the Loyalty Management Receipt Scanner Kit unlocked package in their org, new users are automatically assigned the Receipt Scanning permission set. The Receipt Scanning permission set provides users access to manage the capabilities of the Loyalty Management Receipt Scanner Kit unlocked package. Assign existing users who need the permissions to manage and work with the capabilities of the package the Receipt Scanning permission set.

3.  [Assign Permission Set for Members to Access Receipt Scanner](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-assign-permsets.md)  


    For your members to access the Receipt Scanner feature on their mobile devices, assign the Receipt Scanning permission set to the Experience Cloud users. Assign permission set to the members to ensure that Apex classes are automatically run when members upload a receipt. After you assign the permission set, modify the Receipts object to provide read and edit permissions.

4.  [Create a Named Credential](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-create-namedcred.md)  


    Connect Amazon Web Services (AWS) with the Loyalty Management Receipt Scanner Kit unlocked package. Make callout requests to AWS from Salesforce after a receipt is uploaded. The AnalyzeExpense API then scans the receipts to analyze and interpret the information from the receipt.

5.  [Create an External Client App](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-create-connectedapp.md)  


    Create an external client app for Amazon Web Services (AWS) to connect with the Loyalty Management Receipt Scanner Kit unlocked package. This external client app enables secure OAuth authentication so that the Expense Analysis API runs after the receipts are uploaded and creates transaction journals for the submitted receipts.

6.  [Add a Loyalty Program Name](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-addprogramname.md)  


    The Loyalty Management Receipt Scanner Kit unlocked package has a custom label to store the name of your loyalty program. 

7.  [Add API Endpoint Details in Custom Setting](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-addapiendpoint.md)  


    The Loyalty Management Receipt Scanner Kit unlocked package has a custom setting to store the API Gateway endpoint URL and bucket details from your Amazon Web Services (AWS) account.

8.  [Create a Remote Site Setting](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-createremotesite.md)  


    Before any Apex callout can call the API Gateway endpoint, register the API Gateway endpoint on the Remote Site Settings page. Remote site settings authorize your org to access external websites.

9.  [Enable Receipt Scanning](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-enablereceiptscanning.md)  


    Enable receipt scanning in the org where the Loyalty Management Receipt Scanner Kit unlocked package is installed. Members can then use their mobile device to upload receipts and get loyalty points.


