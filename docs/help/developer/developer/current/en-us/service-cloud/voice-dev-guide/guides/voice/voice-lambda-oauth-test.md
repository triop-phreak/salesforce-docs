---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fa8a467e99fbd6edb12dbd219c91bb886465663c1403498f98b1a2137cc2f6b
title: Test OAuth with Salesforce Voice Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-oauth-test.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-oauth-test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5c24339f6db2f9af245079ee2ea8a27f5e202acedc2bc7ab0a669dc50264e58
products:
  - Service Cloud Voice
---

# Test OAuth with Salesforce Voice Lambda Function

To test that you have OAuth set up for the `InvokeSalesforceRestApiFunction` Lambda function, create a test event.

1.  Log in to AWS Console \> Lambda \> Functions.

2.  Select the `{Your Contact Center Name}-InvokeSalesforceRestApiFunction` Lambda function.

3.  Click the **Test** dropdown menu and select **Configure test event**.

4.  Copy the JSON information to use as your test event. Put the entire query on one line. Contact Salesforce Support if you don’t already have some test data to use.

    For example:

    ```javascript
    {
      "Details": { 
        "Parameters": { 
          "methodName": "queryRecord", 
          "soql": "SELECT Id FROM Case WHERE ContactPhone = '+14155551234' AND IsClosed = false"
        }
      }
    }
    ```

5.  Select the test event and click **Test**.

6.  Verify that the test succeeded.


