---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f95c24335599a2e5b62068b7ac125b5f0d7b5e66e61c27c278943c193ee60dfd
title: Connect the Gemini Agent to Salesforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874d16ef9cdcf9de1033c4c972fa3cfd5a683ebc8b224926fdde6d1ff42e96f9
description: In Gemini, add the Salesforce Headless 360 connector with the consumer key and secret from your Salesforce admin. Then choose how the Gemini agent confirms changes to Salesforce records.
products:
  - Platform
release: "264"
---
# Connect the Gemini Agent to Salesforce (Beta)

In Gemini, add the Salesforce Headless 360 connector with the consumer key and secret from your Salesforce admin. Then choose how the Gemini agent confirms changes to Salesforce records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14112e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14112e79 ">To add the Salesforce Headless 360 connector and enter the connector values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14112e79 ">Gemini admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, get [the consumer key, the consumer secret, and the My Domain URL](https://help.salesforce.com/s/articleView?id=platform.gemini_get_key.htm&release=264.0.0&type=5 "In Salesforce, copy the consumer key and secret from the external client app, and give them to your Gemini admin.") from your Salesforce admin.

1. In the Gemini app, go to **Connectors**.
2. Select **New data store**. Then search for and select **Salesforce Headless 360**.
3. Click **Add data source**.
4. Under **Authentication settings**, select **OAuth 2.0 (Bring Your Own App)** as your authentication method.
5. Enter these values as you configure your Salesforce connection:
    1. **Instance URL**: Your My Domain URL.
    2. **Client ID**: The consumer key.
    3. **Client Secret**: The consumer secret.
6. Click **Verify Auth**. When prompted, accept the terms to connect your Salesforce org. Then click **Continue**.
7. Under **Entities to search**, select **Salesforce MCP**.
8. To limit the Salesforce tools that the connector uses, make your selections in the **Actions** section.
    
    Read tools such as **Describe**, **Discover**, and **Dispatch (Read-Only)** are selected by default. You can also enable **Dispatch** and **Display Widget**. When you enable **Dispatch**, Google asks users to allow the action before it proceeds. To keep the connector read only, disable the **Dispatch** tool.
9. In the **Configuration** section, name your connector. You can also specify a location and a sensitive data protection policy.
10. Click **Create**.

Share the connector with your users. Make sure that they're assigned the Salesforce in Gemini User permission set in Salesforce. Then, tell them to [log in to Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_log_in.htm&release=264.0.0&type=5 "Connect the Gemini agent to your Salesforce account so that you can work with your Salesforce data in Gemini."). Each user logs in with their own Salesforce credentials and adds the Salesforce plugin for themselves.