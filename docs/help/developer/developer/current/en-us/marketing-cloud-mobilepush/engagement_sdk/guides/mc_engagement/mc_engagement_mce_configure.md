---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93be65fab8fc623d34afe9b47a591291ac7acf2862c23ed038fb60ea24313de9
title: Configure Marketing Cloud Engagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_mce_configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_mce_configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a4a0bbcfc35def03c02d7010b422c8240fafb63b241d60ff08ddd7b9c60c498
products:
  - Marketing Cloud Engagement
---
# Configure Marketing Cloud Engagement

Before you integrate the Salesforce Engagement SDK with your app, complete these steps to set up and configure Marketing Cloud Engagement.

## Prerequisites

Before you begin, provision your app with Apple and Firebase. This step ensures that users of your apps receive push messages. For more information, see [Prerequisites](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/before-you-begin/engagement_sdk_guides_before_you_begin_prereqs.md).

## Provision User Access

To set up your app, test messages, and review analytics in MobilePush, make sure that your user account has the necessary permissions.

1. In Marketing Cloud Engagement setup, go to **Administration** > **Users**.
2. Select a user.
3. Click **Manage Roles** > **Edit Permissions**.
4. In the MobilePush section of the permissions tree, select all checkboxes under **General**, **Message**, and **Reporting**.

   These permissions are required to set up your app, send messages, and review analytics.

5. In the Contact Builder section of the permissions tree, add the **access and view all contacts** permission.

   These permissions are required to test and verify registration information that is sent from the SDK and to review the MobilePush data model before sending attributes from the SDK.

6. In the Journey Builder section of the permissions tree, select all checkboxes under **General** and **Automation**.

   These permissions are required to test and verify messages in Journey Builder.

7. In the CloudPages section of the permissions tree, select all checkboxes under **General**.

   These permissions are required to create, test, and verify inbox messages.

## Create an App

Ask your marketing admin to create an app in MobilePush, or create it yourself.

1. In Mobile Studio, on the MobilePush tab, select **Administration**.

   **note:** If you don’t see this option, you don’t have permission to administer MobilePush. Contact a Marketing Admin for assistance.

2. Click **Create New App** and complete the workflow.
   ![Create an app on MobilePush](https://developer.salesforce.com/media/quickstart/create-new-app-mobilepush.png '{"class": "image-xl"}')

## Retrieve Required SDK Configuration Data

Ask your marketing admin to locate the following required SDK configuration data on your app’s administration page in MobilePush, or locate the information yourself.

To connect your app to Marketing Cloud Engagement, add the configuration data from MobilePush to the SDK config file for your app.

- App ID
- Access token
- App endpoint

  ![Retrieve Access Token, App ID, and App endpoint](https://developer.salesforce.com/media/quickstart/retrieve-sdk-configuration-data.png)

- MID

  ![Retrieve MID](https://developer.salesforce.com/media/quickstart/retrieve-mid-mobilepush.png '{"class": "image-md"}')

## See Also

- _Salesforce Help_: [MobilePush App Administration](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mobilepush_administration.htm)
