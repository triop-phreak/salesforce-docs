---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19aeeb62faaf5d476c9796de3358e3c447b9584e2252e62ec3cd0404638fef43
title: Configure Renewal Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_renewal_notifications_510048.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_renewal_notifications_510048.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec195c2922b90a1dbdc5ced0163614355533b32f33c405b2554bc914a24f26b
description: You can send email notifications for policies that are up for renewal. When sending this email from Salesforce, you can select the organization-wide email address for the email’s From field and notifications are sent to email addresses listed in the member's Account record.
products:
  - Insurance
release: "264"
---
# Configure Renewal Notifications

You can send email notifications for policies that are up for renewal. When sending this email from Salesforce, you can select the organization-wide email address for the email’s **From** field and notifications are sent to email addresses listed in the member's Account record.

1. Make sure all member Account records are associated with an email.
2. From Setup, use Quick Find to search for org.
3. Click **Organization-Wide Addresses**.
4. Under **User Selectable Organization-Wide Email Addresses**, click **Add**.
5. Enter the email details and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Make sure you use a valid email address. You receive a verification email at the address and need to take action to complete the process.
6. When the renewal email batch job completes its run, you have the option to get an email notification. To set this up, navigate back to your org, use the App Launcher to open **Vlocity Scheduled Jobs**.
7. Open **PolicyRenewBatch**.
8. In **Details**, under **Data Source Settings**, enter the email ID in **Email Address List**. This is the email where you get the completion notifications.
9. Click **Save**.
10. To start the batch job scheduler and run it at intervals of 15 minutes, navigate to Setup and click **Developer Console**.
11. From **Debug**, select **Open Execute Anonymous Window**.
12. Enter this code and click **Execute**.
    
    ```
    vlocity_ins.VlocityBatchFramework batchFramework = new 
    vlocity_ins.VlocityBatchFramework();
    batchFramework.startBatchScheduler('15 Minutes');
    ```