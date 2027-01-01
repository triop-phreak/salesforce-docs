---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bc87a15b7aaf8e460069b8b594dc74d2ecf8422bd318f53a4f75635fa60fb13
title: Connect Individual Campaigns Between Account Engagement and Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_map_pardot_to_sfdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_map_pardot_to_sfdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b3821f4d67907e009019d72c9327cd30b1e7814762ed340571fb7733a6fdeb2
description: You can map an Account Engagement campaign to a Salesforce campaign to track campaign activities.
products:
  - Sales Cloud
release: "264"
---
# Connect Individual Campaigns Between Account Engagement and Salesforce

You can map an Account Engagement campaign to a Salesforce campaign to track campaign activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32151e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32151e79 ">To connect individual campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32151e79 ">Account Engagement Marketing role</td>

          </tr>
        </tbody>
      </table>

1. Under Connected Campaigns settings, deselect **Use Salesforce to manage all campaigns**.
2. Open the Account Engagement Campaigns page.
    - In Account Engagement, select **Marketing** and then **Campaigns**.
    - In the Lightning app, select **Account Engagement Campaigns**. This tab isn’t visible by default—an admin must add it.
3. Select the **Unconnected Campaigns** view.
4. For the Account Engagement campaign that you want to connect, click **Connect to CRM Campaign** and then select the associated Salesforce campaign.

#### See Also

- [Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&type=5&language=en_US)