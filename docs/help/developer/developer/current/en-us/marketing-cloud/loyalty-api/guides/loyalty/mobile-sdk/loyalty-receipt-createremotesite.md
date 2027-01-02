---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 626ecd25f9e745e175306960291baccc314c672c09a859271fbded10d07521ad
title: Create a Remote Site Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-createremotesite.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-createremotesite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e426170e360fd95d8a48b312fe3107ba485fb741924489c4a806df1084db4e3
products:
  - Loyalty Management
---

# Create a Remote Site Setting

Before any Apex callout can call the API Gateway endpoint, register the API Gateway endpoint on the Remote Site Settings page. Remote site settings authorize your org to access external websites.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

|User Permissions Needed| |
|-----------------------|--|
|To configure remote settings:|Customize Application or Modify All Data|

1.  In the Quick Find box, enter `Remote`, and then select **Remote Site Settings**.

2.  Click **New Remote Site**.

3.  Enter `AWS Gateway Remote Site ` as the remote site name.

4.  Enter the Invoke URL of your Amazon Web Services account.

    For example, a sample Invoke URL looks like this: `https://*********.execute-api.us-east-2.amazonaws.com`

5.  Save your changes.


