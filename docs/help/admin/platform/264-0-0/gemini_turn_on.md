---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ef575a049eac171f930e38fb5bf8f5e4819b0914216574b684e9ed899837213
title: Turn On Salesforce in Google Gemini (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e0b0475cc72a5f5a857b6d7cd01d998da586cd501ff46112a77ac67490a426c
description: Use Salesforce Go to turn on Salesforce in Google Gemini (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that the Gemini agent uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Gemini admin.
products:
  - Platform
release: "264"
---
# Turn On Salesforce in Google Gemini (Beta)

Use Salesforce Go to turn on Salesforce in Google Gemini (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that the Gemini agent uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Gemini admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8330e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8330e79 ">To turn on Salesforce in Google Gemini (Beta):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8330e79 ">Customize Application AND View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8330e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8330e79 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce Go pages, including the Salesforce in Google Gemini (Beta) page, aren't available in sandboxes yet. To test Salesforce in Google Gemini in a sandbox, see [Test Salesforce in Google Gemini in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_sandbox.htm&release=264.0.0&type=5 "Try Salesforce in Google Gemini with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Gemini to your sandbox yourself. Register Gemini as an agent in the Headless Toolkit App, and then connect Gemini to your sandbox's Salesforce MCP server.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note In some Developer Edition orgs, the Salesforce in Google Gemini (Beta) page doesn't appear in Salesforce Go. If you don't see it, contact your Salesforce account executive.

1. From the gear icon, select **Salesforce Go**, and then search for **Salesforce in Google Gemini (Beta)** on the Salesforce Go Home page.
2. Select **Set Up**, and then, on the setup page, select **Get Started**.
3. Turn on **Salesforce in Google Gemini (Beta)**, and accept the terms.
    
    Salesforce Go activates the Headless 360 MCP server, creates the Salesforce in Gemini User permission set, and creates the Google Gemini Integration external client app with the callback URLs, OAuth scopes, and security settings that the Gemini agent needs.
4. Under **Manage User Access**, assign the Salesforce in Gemini User permission set to the users who need access.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

Next, [get the consumer key and secret](https://help.salesforce.com/s/articleView?id=platform.gemini_get_key.htm&release=264.0.0&type=5 "In Salesforce, copy the consumer key and secret from the external client app, and give them to your Gemini admin.") for the Gemini admin.