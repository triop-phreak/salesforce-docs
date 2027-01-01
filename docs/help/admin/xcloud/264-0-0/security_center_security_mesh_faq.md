---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75b6763b7d44e6c0b82bf40800d32dbd757db4cdf5af1b893c59eda5aed22ca
title: Security Mesh FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b9b68014df65cae5dda013844933313f70782f6b379424fccad74bdeaf9fdfb
description: Find answers to common questions about setting up and using Security Mesh.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Security Mesh FAQs

Find answers to common questions about setting up and using Security Mesh.

| Question | Answer |
| --- | --- |
| Can I change my data space or workspace after setup? | You can't modify these values after you configure them. However, you can change the daily update time or trigger a manual update at any time from the **Configure environment** icon on the Signal Definitions page. |
| Why don't I see data immediately after clicking **Submit**? | After you click **Submit**, Security Mesh provisions data streams and creates models in the background. You can monitor these backend events in **Setup** | **App Hub** | **Monitor**. |
| How do I change how often a signal definition refreshes, or refresh it manually? | In the Signal Definitions grid, open the signal definition's row menu, select **Configure**, and select a frequency (and a **Day** and **Time**, if applicable). To pull new data manually, click **Refresh Now**. |
| How do I delete a signal definition? | In the Signal Definitions grid, open the signal definition's row menu and select **Delete**. Your Security Mesh environment needs at least one signal definition to remain connected. |
| How do I rotate or edit the API key for a webhook signal definition? | Open the row menu for the webhook signal definition, select **View Webhook Details**, and click **Edit API Key**. Update the **API Header** or select **Generate a new API Key**, and then save. Update the webhook details anywhere the webhook is used afterward. |
| Why is my signal definition not appearing or working? | Verify that you have the required subscriptions and permissions for your specific data source. Requirements vary by connector type. |
| My webhook-based signal definition isn't receiving any data. What should I check? | In the Signal Definitions grid, confirm that the **Webhook** column shows **Enabled**. If it's disabled, open the row menu, select **View Webhook Details**, and set the **Endpoint Status** to **Enabled**. Also verify that the external application is using the correct webhook endpoint URL and API key. For execution details, check **Setup** | **App Hub** | **Monitor**. |
| My signal definition shows an error status. How do I troubleshoot it? | Use App Hub to investigate signal definition errors. In **Setup**, search for and select **App Hub**. On the **Apps** tab, find your signal definition by name, status, or template. Click the app name to view details, or switch to the **Monitor** tab to inspect execution logs and task failures. |
| How do I view detailed execution logs for a signal definition? | In App Hub, select the **Monitor** tab. Find your event by filtering for a specific app or searching by event name. Click the event name to see task details, status, and any error information. |
| How do I know how much Okta data my org will send to Security Mesh before I connect? | You can estimate your expected ingestion volume by gathering System Log event counts and user counts in the Okta Admin Console. See [Estimate Okta Event and User Volume for Security Mesh](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_estimate.htm&release=264.0.0&type=5 "Read Okta System Log event and user counts in the Okta Admin Console to calculate a daily average and expected monthly volume for Security Mesh."). These counts don't reflect cost or consumption credits. For pricing details or to understand how volume affects credit consumption, check your contract or contact your Salesforce account executive. |