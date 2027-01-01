---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc98ad382f3620056c02fa5dd7758d8f602a33e3ffa8e01910e72cdf0aaadc50
title: Manage Security Mesh Webhook Signal Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_webhook.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_webhook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d785ae175c4007e2cce1a8bbfe1e5918cab47468f385c2e29f4d83d03bfeb327
description: For signal types that use a built-in webhook, manage the webhook connection by enabling or disabling data ingestion, rotating the API key, or updating the API header.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Security Mesh Webhook Signal Definitions

For signal types that use a built-in webhook, manage the webhook connection by enabling or disabling data ingestion, rotating the API key, or updating the API header.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d189496e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189496e74 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189496e74 ">View Security Center Pages</td>

          </tr>
        </tbody>
      </table>

When you create a webhook-based signal definition, Security Mesh generates a unique endpoint URL and API key. Provide these credentials to the external application to start receiving security data. The Webhook column in the Signal Definitions grid shows the status of each webhook connection.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip To copy the endpoint URL, open the signal definition’s row menu and select **Copy Webhook Endpoint**.

1. From the Configuration tab, under **Security Mesh**, select **Signal Definitions**, and then locate the signal definition in the Signal Definitions grid.
2. Open the signal definition's row menu and select **View Webhook Details**.
3. Update the webhook connection settings.
    - To stop or resume data ingestion, set **Endpoint Status** to **Disabled** or **Enabled**.
    - To rotate the API key or update the API header, click **Edit API Key**, then update the **API Header** or select **Generate a new API Key**.
4. Save your changes.

If you change the API key or API header, update the webhook details in any application using this webhook.