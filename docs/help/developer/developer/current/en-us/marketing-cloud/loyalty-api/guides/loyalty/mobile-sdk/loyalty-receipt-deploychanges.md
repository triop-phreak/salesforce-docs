---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9aea18a19efd20edf7d08ab1a8f5ae2511e7826bffd7d9049c3f83550434ddb
title: Get the Invoke URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-deploychanges.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-deploychanges.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5895d60dfd2d6c67d278dc3423e6c5b1979b48f37a7a96d2790ad792b7ff1a42
products:
  - Loyalty Management
---

# Get the Invoke URL

After you create the API and select a deployment stage, deploy the API so that members can upload their receipts and get loyalty points. This invoke URL is used to create the API Endpoint Details custom setting and represents the Remote Site URL for your AWS API Gateway endpoint.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **API Gateway**.

3.  Click the name of the API that you created.

4.  Click **Deploy API**.

5.  Select the deployment stage.

    If you don’t have a stage, select **[New Stage]** and enter the stage name and the deployment description.

6.  Click **Deploy**.

    The deployment takes a couple of minutes to be completed.

7.  Under Stage details, click ![Copy icon](https://developer.salesforce.com/media/loyalty-api/loyalty_aws_copyicon.png), and copy the Invoke URL.


