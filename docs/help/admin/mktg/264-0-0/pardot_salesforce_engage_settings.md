---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba44855c2490e7c62a4f56f1babbe624a964bb850079f5ab4290255265abf0c9
title: Edit Email Limits and Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_salesforce_engage_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_salesforce_engage_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f44bef81cf1dcd2d2f2e638ecee5553b23cfc85114046d929c04a193df35189d
description: In your Account Engagement settings for Sales Emails and Alerts, an admin can set a campaign send limit, exclude opted out prospects from emails, turn off tracking for Gmail, and set a default template to use with these campaigns. These settings apply to all Sales and Email Alerts users in your business unit.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Edit Email Limits and Options

In your Account Engagement settings for Sales Emails and Alerts, an admin can set a campaign send limit, exclude opted out prospects from emails, turn off tracking for Gmail, and set a default template to use with these campaigns. These settings apply to all Sales and Email Alerts users in your business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>All editions with Sales Emails and Alerts</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85609e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85609e60 ">To change the send limit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85609e60 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit**, and select **Salesforce Engage**.
3. Configure the Engage Campaign Limit and Email Options settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Engage Campaign Limit | Limits the number of Engage Campaign emails an Engage user can send over a 24-hour period. Choose a number from 0 through 500. 24-hour rollovers respect the user’s timezone. |
    | Exclude opted out prospects from 1:1 Engage emails sent from Salesforce | Prevents users from sending 1:1 emails to prospects who opted out of marketing emails. |
    | Prevent Engage for Gmail from tracking opens and clicks | Turns off Engage for Gmail’s tracking functionality. |
4. Save your changes.

#### See Also

- [Exclude Opted-Out Prospects from 1:1 Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_respect_opt_out.htm&release=264.0.0&type=5 "An Account Engagement admin can control whether users can send 1:1 emails to opted-out prospects from Sales Emails and Alerts.")