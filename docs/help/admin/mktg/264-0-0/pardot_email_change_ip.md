---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94914b91bca88495e1ca67c23b276e81cd3da21c1cb3b7ac6702ffb1f7500411
title: Change Your Sending IP Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_email_change_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_email_change_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72fe66e7a1d5c79e172dac43f56ca3de86676e76c0f669165c080db60906726b
description: Account Engagement Advanced and Premium editions come with a dedicated sending IP. If you send more than 250,000 emails per month, you’re required to use a dedicated sending IP. You can change the IP type in your business unit settings.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Change Your Sending IP Type

Account Engagement Advanced and Premium editions come with a dedicated sending IP. If you send more than 250,000 emails per month, you’re required to use a dedicated sending IP. You can change the IP type in your business unit settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an additional cost in: Account Engagement <strong>Plus</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85465e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85465e76 ">To edit business unit settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85465e76 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

Review these considerations before changing your IP type.

- If you send more than 100,000 emails per month, we recommend a dedicated IP. If you send less than 100,000 emails per month or your sending volume fluctuates, we recommend a shared IP.
- You’re required to use a dedicated IP when you send more than 250,000 emails per month.
- You can change the sending IP for your account two times. To change it again after you’ve reached the limit, contact Salesforce Customer Support.
- When you switch to a shared IP, you give up your dedicated IP address permanently. If you switch to a shared IP and then switch back to a dedicated IP, you’re assigned a new dedicated IP address.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit** and scroll to **IP Type**.
3. Click the dropdown menu and select a dedicated or shared IP.
4. Save your changes.