---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba553949ff0773c699263bab9cafae01a33b5aba5a65701e0149a8ffe3982a2
title: Troubleshoot Marketing Cloud Engagement for Industries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/mcngo_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.mcngo_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebfab0a7b6f4fcb5a9cca5629b13c1b21e0aec4c70389096ce0c8018c7fdb390
description: Resolve errors and configuration issues in Marketing Cloud Engagement for Industries.
products:
  - Nonprofit
  - Education
  - Marketing Cloud Engagement
release: "264"
---
# Troubleshoot Marketing Cloud Engagement for Industries

Resolve errors and configuration issues in Marketing Cloud Engagement for Industries.

- **[Fix Get Started Page Errors](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_troubleshoot.htm&release=264.0.0&type=5)**  
    Resolve errors that occur on the Marketing Cloud Engagement for Industries Get Started page.
- **[Synchronize Data Extensions](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_troubleshoot.htm&release=264.0.0&type=5)**  
    Create a synchronized data extension during the Get Started workflow to allow data to flow from CRM to Marketing Cloud.
- **[Update Email Asset Colors](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_troubleshoot.htm&release=264.0.0&type=5)**  
    Change the theme color for an email asset after it's deployed.
- **[Still Need Help?](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_troubleshoot.htm&release=264.0.0&type=5)**  
    Connect with community resources for additional help with Marketing Cloud Engagement for Industries.

## Fix Get Started Page Errors

Resolve errors that occur on the Marketing Cloud Engagement for Industries Get Started page.

If you encounter errors when working through the Marketing Cloud Engagement for Industries Get Started page, ensure that you:

- Have the necessary system permissions.
- Performed the necessary steps in the process.

The Marketing Cloud Engagement for Industries Get Started page is modeled on the [Marketing Cloud Connect Setup](https://trailhead.salesforce.com/en/content/learn/modules/marketing-cloud-connect) module in Trailhead. To resolve issues you experience in the Get Started page, follow the instructions in the Trailhead module.

## Synchronize Data Extensions

Create a synchronized data extension during the Get Started workflow to allow data to flow from CRM to Marketing Cloud.

If you deploy assets without setting up the synchronized data extensions, assets are deployed but the SQL query automations are not. An error message appears about 10 minutes after deployment indicating data failure.

[Synchronize Your Salesforce Data with Marketing Cloud](https://help.salesforce.com/s/articleview?id=sfdo.mcngo_sync_data.htm&type=5) prior to deploying assets.

## Update Email Asset Colors

Change the theme color for an email asset after it's deployed.

You can customize assets with your organization’s branding before you deploy them on the Get Started page. To change the theme color for an email asset after it's deployed:

1. Log in to Marketing Cloud.
2. Go to **Email Studio** | **Email**.
3. Click **Content**.
4. Select an asset to edit. Be sure to select an asset where the type is Template, not Template-Based Email.
5. Click **Edit**, and then **Edit Content**.
6. Click **Code View**.
7. Find the AMPscript line that sets the theme color.
    
    For example: `SET @companyColor = TreatAsContent('#000000')`
    
    Here, the color code is #000000.
8. Enter a new color code.
9. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)
    
    Note The theme color update isn't visible when you view the asset. You will see the updated color when you preview and send the email.

To update existing emails that use a template where you updated the theme color:

1. Go to **Email Studio** | **Email**.
2. Select an email to edit.
3. Click **Edit**, and then **Edit Properties**.
4. Find the Template Changed warning message and click **Update Email Now**.
5. Click **Next** and save your changes.

## Still Need Help?

Connect with community resources for additional help with Marketing Cloud Engagement for Industries.

Join the [Trailblazer Community](https://trailhead.salesforce.com/en/trailblazercommunity) and reach out for help. This online community is where users connect with other Trailblazers to share ideas and ask for help.

If you're still having trouble, contact Salesforce Support.

See Also:

- [Trailhead: Marketing Cloud Connect Setup](https://trailhead.salesforce.com/en/content/learn/modules/marketing-cloud-connect)
- [Marketing Cloud Troubleshooting Guide](https://help.salesforce.com/articleview?id=mktg.mc_co_troubleshooting_guide.htm&type=5)