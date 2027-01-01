---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c2a8091b895b5ba13113b4b4ca86dad2a1fb6eebfb78a8c4f0657cb1fcfe15
title: Add IP Addresses to the Login IP Allowlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_allowlist_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_allowlist_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f711a9ce26fbfa1203e8b540db389108e0696698bba38d7b702207a6569eacb3
description: Add IP addresses and ranges to the login IP allowlist for Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add IP Addresses to the Login IP Allowlist

Add IP addresses and ranges to the login IP allowlist for Marketing Cloud Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Marketing Cloud Engagement editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d44034e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44034e54 ">To add IP ranges to the login IP allowlist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44034e54 ">Marketing Cloud Administrator</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement setup, in the Quick Find box, enter allowlist, and then select **Login IP Allowlist**.
2. Click **Create**.
3. Enter the beginning and ending IP addresses of the range that you want to add to the allowlist.
4. For **Login Source**, select a login method for the IP range. Choose from these options:
    - **Any**: Users from the specified IP range can access Marketing Cloud Engagement by using the API or web interface.
    - **API**: Users from the specified IP range can access the API.
    - **User Interface**: Users from the specified IP range can access the web interface.
5. Save your changes.

After you add addresses to the allowlist, [configure the login IP allowlist enforcement settings](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_allowlisting.htm&release=264.0.0&type=5 "Configure the behavior of the login IP allowlist in your Marketing Cloud Engagement account.").