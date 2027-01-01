---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe0aadcf359643977730f4dc3bea137f43a557771f20a3f3c1267bdf2a6709f1
title: Configure Document Generation Notifications for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_document_generation_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_document_generation_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b0116714e9c671fb1b788d2813a145f8084e3ee69b0e4159884dcdf180b5899
description: You can notify your users with timely email and in-app notifications for server-side document generation. In-app notifications are available by default and you can enable or disable the email notifications.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Document Generation Notifications for Salesforce Contracts

You can notify your users with timely email and in-app notifications for server-side document generation. In-app notifications are available by default and you can enable or disable the email notifications.

The in-app notification displays the success or failure of the document generation request along with the request number and contract number. If document generation was a success, you can click on the notification to open the generated contract document version in the contract’s documents tab.

Example of document generation successful notification.

![Contract document generation success notification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_inapp_notification_success.png)

Example of document generation failure notification.

![Configure document generation failure notification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_inapp_notification_failure_clm240.png)

An email notification is sent to the user who initiated the document generation. The email provides information related to the success or failure of the document generation request along with the request number and contract number. If document generation was a success, you can click on the link to open the generated contract document version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note If you are not logged into the org, when you click on the link in the email and application will ask you to log in to view the document generation details.

Example of document generation successful email.

![Sample document generation success email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_email_notification.png)

Example of document generation failure email.

![Sample document generation failure email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_emailnotification_failure.png)

## Manage Notification Delivery Settings for Salesforce Contracts

You can enable or disable server-side document generation email and in-app notifications from the Notification Delivery Settings. The Notification Delivery Settings are at the root level; therefore, it overwrites the Email Notification On Document Generation config contract type setting.

1. From Setup, in the Quick Find box, enter Notification, and then select Notification Delivery Settings.
2. In the Salesforce Contracts section, click **Generated Documents** notification type, and select **Edit** from the dropdown menu.
    
    Notification Delivery Settings shows you only the notification types available for your org.
3. Do one of the following:
    
    - To enable notifications, select the channels for your notification type.
    - To disable notifications, deselect the channels for your notification type.
4. Save your changes.

## Manage Email Notifications for Salesforce Contracts

You can set up email notifications for server-side document generation using the Email Notification On Document Generation contract type config setting. The default setting is set to False.

1. From Setup, in the Quick Find box, enter Contract Type Config.
2. Click **Contract Type Config**.
3. Click the dropdown arrow next to Email Notification On Document Generation and click **Edit**.
4. Enter True in Config Value to enable email notifications.
5. Click **Continue**.