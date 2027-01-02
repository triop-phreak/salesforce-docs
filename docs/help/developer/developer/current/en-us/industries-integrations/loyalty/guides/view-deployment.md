---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb8e8697ae40da1b9f4ff6c9cb48e4c06f8059e3c4ae7861a32bac1686c408a3
title: View the Deployment Status of Integration Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/view-deployment.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/view-deployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14ea314aa9f29b2e9450e196c4779034ce60378e5995ae2c27b27d097cc29a3
products:
  - Loyalty Management
---
# View the Deployment Status of Integration Apps

After the integration is enabled, you can view the status of your app deployment. From API Manager, use the `api_id` to search for the app. To get the ID for your app, from your MuleSoft Runtime Manager account, go to **Applications** > **Settings** > **Properties**, and copy the **api_id**.

The naming convention of the application is `(app-name)\_(YYYY).(MM).(DD).(HH).(MM).(SS)`. For example, the name for the Loyalty Management POS API OAuth Provider app is `lc-oauthprovider-api-impl_2023.09.06.21.45.09`.
