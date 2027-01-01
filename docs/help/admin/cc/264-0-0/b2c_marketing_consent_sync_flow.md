---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c825b4f8395db0432b6f312462e4f1b09e9218ac216f5f930acc32acb0bec33
title: Sync Shopper Consents from Data Cloud to B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_consent_sync_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_consent_sync_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7169e70d83367e7713366279de9b13d86f2b8679cb9ca335855e7a092d0baa0
description: Data 360 and B2C Commerce store shopper consent preferences separately. Create a flow that pushes opt-out updates from Data 360 to B2C Commerce using a prebuilt template.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sync Shopper Consents from Data Cloud to B2C Commerce

Data 360 and B2C Commerce store shopper consent preferences separately. Create a flow that pushes opt-out updates from Data 360 to B2C Commerce using a prebuilt template.

Make sure that your Salesforce admin assigns you the Commerce C360 Admin permission set.

1. In your Salesforce org, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Flows**.
2. Click **New**.
3. In the New Automation window, search for and select **Commerce 360 Consent Sync Automation Template**.
4. In the Template Details window, click **Next**.
5. In the Configure Automation window, confirm the consent sync flow details.
    
    Data 360 automatically populates these fields. Optionally, modify these fields.
    
    - **Label**: The consent sync flow name.
    - **API Name**: The consent sync flow's unique API name.
    - **Data Space**: The data space to associate with the consent sync flow. If you have multiple data spaces, select the one you want to use from the dropdown.
    - **Marketing Workspace**: The marketing workspace to associate with the consent sync flow. If you have multiple marketing workspaces, select the one you want to use from the dropdown.
6. Click **Create**.

By default, this process creates a flow for pushing opt-out updates. To push other updates, such as opt-in updates, configure the flow. To configure the flow, click **Edit** in the Data Cloud Trigger Flow and add consent update conditions in the **Set Entry Conditions** section.