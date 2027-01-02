---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66ab48ecef1b87a45f0d06f953364d7dd426d2ad6ebae690e775759e7da12221
title: Refresh a Sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-sandbox-refresh.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-sandbox-refresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99aa313dc929183bcd506a95cfe312b4850bf8cfbce86c0fee7d3d007b963e49
products:
  - Service Cloud Voice
---

# Refresh a Sandbox

Refreshing a sandbox updates its metadata from the source org.

|                                 |            |
| ------------------------------- | ---------- |
| **Ease of Implementation**      | Medium     |
| **Estimated Time to Implement** | 30 minutes |

In this example, we show you how to reuse an AWS Account to refresh your sandbox and relink the refreshed sandbox to the Amazon Connect instance.

This configuration applies to users of Salesforce Voice with telephony provided by Amazon Connect.

- If your telephony model is [Salesforce Voice with Amazon Connect](https://help.salesforce.com/apex/HTViewHelpDoc?id=voice_turn_on_parent.htm), complete all the refresh steps in this page.
- If your telephony model is [Salesforce Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_pt_amazon_setup.htm&type=5), complete the steps in this page except for the ones you are asked to skip.

Note: Starting in the Summer '26 release, connected apps can no longer be created. New contact centers use external client apps (ECA) for single sign-on (SSO). Contact centers created before the Summer '26 release will continue to use their connected apps for SSO.

In this example, you will perform the following steps to refresh the sandbox:

1.  Retrieve (back up) the metadata for the following packages:

    - \*ConversationVendorInfo
    - CallCenter
    - Single sign-on connected app, if your contact center uses a connected app for SSO

2.  Refresh the sandbox.
3.  \*Deploy the ConversationVendorInfo metadata to the refreshed sandbox.
4.  If your contact center uses an external client app for SSO, call the SSO External Client App Connect API to create the replacement external client app and update the CallCenter metadata with the returned values. If your contact center uses a connected app for SSO, deploy the single sign-on connected app metadata to the refreshed sandbox and update the CallCenter metadata with the new connected app values.
5.  Create the REST API OAuth external client app.
6.  Deploy the CallCenter metadata to the refreshed sandbox.
7.  Map the identity provider (IdP) certificate to the external client app or connected apps.
8.  Update the AWS IAM SalesforceServiceVoiceIdp identity provider with the latest IdP certificate.
9.  Update the AWS Lambda functions with the latest environment variable settings.

\*Skip this step if your telephony model is Salesforce Voice with Partner Telephony from Amazon Connect.

**note:** Don’t migrate single sign-on (SSO) connected apps to external client apps, as this approach interferes with the contact center functioning after migration.

## Prerequisites

Before you begin:

- Verify that you have AWS root user or AWS administrator credentials.
- Verify the AWS Account you want to use isn’t being used by another Salesforce org.
- Review the [Sandbox Org Guidelines](https://help.salesforce.com/s/articleView?id=service.voice_sandbox_guidelines.htm&type=5) guidance around sandbox orgs and sandbox refreshes.
- If your contact center uses an external client app for single sign-on, verify that Identity Provider is enabled in Salesforce Setup and that you have the required Salesforce Voice administrator access. You also need an access token obtained through the standard REST API authentication process.

## Refresh the Sandbox

1.  Skip this step if your telephony model is Salesforce Voice with Partner Telephony from Amazon Connect.

    [Retrieve](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_retrieve.htm) the **ConversationVendorInfo** metadata from the sandbox org to create a backup copy named package.xml. The ConversationVendorInfo package contains information about the AWS Account.

    Here’s a sample version of the `ConversationVendorInfo` package:

    ```nolang
    <!— ConversationVendorInfo Package package.xml-->
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
    <members>SERVICE_CLOUD_VOICE</members>
    <name>ConversationVendorInfo</name>
    </types>
    <version>55.0</version>
    </Package>
    ```

2.  [Retrieve](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_retrieve.htm) the **CallCenter** metadata from the sandbox org to create a backup copy named package.xml. The CallCenter package contains the call center definition used to integrate the Salesforce contact center with the Amazon Connect instance.

    Here’s a sample version of the CallCenter package, where `ContactCenterWest` is the internal name of the contact center:

    ```nolang
    <!— CallCenter Package package.xml-->
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
    <members>ContactCenterWest</members>
    <name>CallCenter</name>
    </types>
    <version>55.0</version>
    </Package>

    ```

3.  If your contact center uses a connected app for single sign-on, [retrieve](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_retrieve.htm) the Single Sign-On Connected App metadata from the sandbox org to create a backup copy named package.xml. The single sign-on connected app package contains the app configuration used to integrate Salesforce with the Amazon Connect instance. If your contact center uses an external client app for single sign-on, skip this step.

    Here’s a sample version of the single sign-on connected app package, where `ContactCenterWest` is the internal name of the contact center:

    ```nolang
    <!— ConnectedApp Package package.xml-->
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
    <members>ContactCenterWest_Connected_App</members>
    <name>ConnectedApp</name>
    </types>
    <version>55.0</version>
    </Package>

    ```

4.  [Refresh your sandbox](https://help.salesforce.com/apex/HTViewHelpDoc?id=data_sandbox_refresh.htm).
5.  Skip this step if your telephony model is Salesforce Voice with Partner Telephony from Amazon Connect.

    [Deploy](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm) the **ConversationVendorInfo** metadata to the refreshed sandbox org and verify that you receive an email from Salesforce confirming Salesforce Voice successfully connected to the AWS Account.

6.  Skip this step if your telephony model is Salesforce Voice with Partner Telephony from Amazon Connect.

    Perform the following steps to finish turning on Salesforce Voice in the refreshed sandbox org:

    - Go to **Setup \> Voice \> Amazon Setup** and verify that **Turn on Voice with Amazon Connect is ON** and grayed out.
    - In the Register Tax Number section, click **Confirm Settings**.
    - Verify that you receive an email from Salesforce confirming Salesforce Voice is turned on.

7.  If your contact center uses an External Client App for single sign-on, create the replacement SSO External Client App. See [Create an SSO External Client App with Connect API](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-sso-eca.md). Then copy the returned `appId` and `identityUrl` values into `reqConnectedAppId` and `reqIdentityUrl` in the backed-up CallCenter metadata.
8.  If your contact center uses a connected app for single sign-on, [deploy](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm) the single sign-on connected app metadata to the refreshed sandbox org.
9.  If your contact center uses a connected app for single sign-on, copy the following values from the newly deployed single sign-on connected app to the CallCenter metadata XML file:

    - **reqConnectedAppId**. From the Developer Console, open the ConnectedApplication.obj file and copy the 15- or 18-digit org ID of the newly deployed connected app. Replace the value of `reqConnectedAppId` in the XML file with the value you just copied.
    - **reqIdentityUrl**. Go to **Setup \> App Manager**. Click **Manage** next to the newly deployed connected app and copy the IdP-Initiated Login URL. Replace the value of `reqIdentityUrl` in the XML file with the IdP-Initiated Login URL value you just copied.

10. If your contact center uses a connected app for single sign-on, give users access to the single sign-on connected app using permission sets (preferred) or profiles. Go to **Setup \> App Manager**. Click **Manage** next to the newly deployed connected app and assign the profiles to the app or enable the Salesforce Voice Permission Set in the app. If your contact center uses an external client app for single sign-on, assign user access through the app's policies using the contact center details page.
11. Set up OAuth for your external client app, as described in [Enable an OAuth Plugin](https://help.salesforce.com/s/articleView?id=xcloud.enable_oauth_plugin.htm&type=5).
12. Delete the `contactCenterChannels` element from the CallCenter metadata XML file.
13. [Deploy](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm) the CallCenter metadata containing the values you just updated to the refreshed sandbox org.
14. Map the IdP certificate to the single sign-on external client app or connected app.

    1.  For a managed external client app, go to **Setup** \> **Voice Settings**, click your contact center name to open the Contact Center Details page, and locate the certificate in the SAML Policies section. For a connected app, find your IdP certificate for single sign-on, select **Setup \> Apps \> Connected Apps \> Manage Connected Apps**, and open the connected app with the label `{salesforce_contact_center_internal_name} Connected App`. Write down the label name of the currently chosen certificate.
    2.  Go to **Setup \> Identity \> Identity Provider** and make sure that the current Idp certificate label is the same as that of the external client app or connected app certificate label noted down in step 15.a. If the labels do not match, update the single sign-on external client app's or connected app's certificate to match with the Salesforce Identity Provider certificate.
    3.  Click **Download Metadata** on the Salesforce Identity Provider page to download the SAML metadata in XML format.

15. Update the SalesforceServiceVoiceIdp provider in AWS IAM with the latest IdP metedata from Salesforce.

    1.  Go to **IAM \> Identity Providers**, and click **SalesforceServiceVoiceIdp** to drill down to the details.
    2.  Click **Replace Metadata** and replace the metadata with the XML file you downloaded in step 15.c.

16. Set the `SALESFORCE_ORG_ID` value depending on your contact center version.

    - For contact center versions below 19.0, set the `SALESFORCE_ORG_ID` environment variable in the AWS Lambda functions to the org ID of the refreshed sandbox.

      1.  [Find and copy the 15- or 18-digit org ID](https://help.salesforce.com/s/articleView?id=000385215&type=1).
      2.  Go to AWS Lambda.
      3.  Click the name of the Lambda function that has the `SALESFORCE_ORG_ID` environment variable. For example, click **InvokeTelephonyIntegrationApiFunction**.
      4.  Change the value of `SALESFORCE_ORG_ID` to the org ID you just copied.
      5.  Repeat these steps for all Lambda functions - including custom ones - that have the `SALESFORCE_ORG_ID` environment variable.

          After you change the `SALESFORCE_ORG_ID` environment variable for each of the impacted Lambda functions. make sure you publish the updated version of the Lambda function and set the Alias to the right version.

    - For contact center versions 19.0 or later, set the value of the `SALESFORCE_ORG_ID` key in the Secret of the contact center.

      1.  In Secrets Manager in the AWS console, select the secret for the contact center. The secret is in the format \<Contact Center Internal Name\>-salesforce-secret.
      2.  In the Secret Value section, select Retrieve Secret and click Edit.
      3.  Select the Plaintext view, and paste the org ID of the refreshed sandbox as the value for the SALESFORCE_ORG_ID key.
      4.  Save your changes.

17. Update the key pair for your contact center. See [Update Contact Center Key Pair](https://help.salesforce.com/s/articleView?id=service.voice_update_key_pair.htm&type=5) for details.

- **[Create an SSO External Client App with Connect API](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-sso-eca.md)**


    Use this Connect API to create a replacement SSO External Client App (ECA) in a sandbox org during a Salesforce Voice sandbox refresh.

**See Also**

- [_Salesforce Help:_ Refresh Your Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&type=5)
- [_Salesforce Help:_ Set Up Salesforce Voice with Amazon](https://help.salesforce.com/apex/HTViewHelpDoc?id=voice_turn_on_parent.htm)
- [_Salesforce Help:_ Set Up Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_pt_amazon_setup.htm&type=5)
- [_Salesforce Help:_ Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console.htm&type=5)
- [_Amazon Documentation:_ AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
- [_Salesforce Help:_ Manage Contact Center Certificates](https://help.salesforce.com/s/articleView?id=service.voice_manage_certificates.htm&type=5)
- [_Salesforce Help:_ Configure Single Sign-on (SSO) to Your Telephony Provider](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_config_sso.htm&type=5)
