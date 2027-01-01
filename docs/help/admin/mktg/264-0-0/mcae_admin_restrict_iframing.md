---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4acfef29b71fbac3c4447aa11262e5e3f8c812bc789e812e7e50c599502c64e7
title: Restrict or Limit Iframing for Account Engagement Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_admin_restrict_iframing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_admin_restrict_iframing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ebfa6bcfa98e7afb9fccd4a90685484f091a8fb7ec1b1f21d8ca40d397757a
description: To help secure your data, specify which web domains can render iframed Account Engagement forms and landing pages. You can restrict iframing completely, allow it only for specific domains, or have no restrictions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Restrict or Limit Iframing for Account Engagement Assets

To help secure your data, specify which web domains can render iframed Account Engagement forms and landing pages. You can restrict iframing completely, allow it only for specific domains, or have no restrictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94525e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94525e62 ">To restrict iframing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94525e62 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

When you restrict iframing completely, iframed assets such as landing pages and forms don’t display on web pages. If you allow iframing on specific domains, iframed assets display only on those domains. You can also allow iframing when you add or edit a tracker domain.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. On the Account tab, click **Edit**.
3. Go to the Iframed Assets setting and select a restriction option.
4. To limit iframing to specific domains, enter the allowed domains. Don’t enclose the domain information in quotes.
    
    Here are some guidelines to keep in mind.
    
    - You can enter a domain URL or IP address, including an optional URL scheme (for example, `http://`).
    - To indicate a range of allowed access, use a leading wildcard (asterisk) in the URL. For example, use `http://*.example.com` to allow any subdomain of example.com.
    - To add multiple domains, press Enter or Return after each domain to format them as separate entries.
5. Save your work.