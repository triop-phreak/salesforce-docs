---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4df7e55d4d45d556bc661a6525a9b0655815187f9e4c34a8c8d2a31a71405cf2
title: Salesforce Voice Authentication When Using InvokeSalesforceRestApiFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-auth.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 875ad82fa1e4473935a70d8c521530ddcf3674072ebcb225730266a465a7cff6
products:
  - Service Cloud Voice
---

# Salesforce Voice Authentication When Using InvokeSalesforceRestApiFunction

OAuth is required if you want to use the `InvokeSalesforceRestApiFunction` Lambda function. If you need to set up or modify the OAuth, refer to these instructions.

OAuth is required if you want to perform Salesforce REST API calls to create, update, or query records in any of your contact flows.

-   **[Set Up OAuth in Your Salesforce Voice External Client App](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-connected-app-oauth.md)**  


    In an external client app, configurations are divided between settings and policies for each plugin. To add an external client app plugin, enable the plugin and configure the settings.

-   **[Set Up OAuth in the AWS Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-aws-oauth.md)**  


    These instructions describe how to set up OAuth on your Amazon Connect instance.

-   **[Test OAuth with Salesforce Voice Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-oauth-test.md)**  


    To test that you have OAuth set up for the `InvokeSalesforceRestApiFunction` Lambda function, create a test event.


**See Also**  


-   [*Salesforce Help:* Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_key_and_cert.htm)
-   [InvokeSalesforceRestApiFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invokesalesforcerestapi.md)

