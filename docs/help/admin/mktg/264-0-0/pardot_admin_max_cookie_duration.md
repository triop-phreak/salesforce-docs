---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db9edcd3d31ccb74b1a8ea10b65c461ba3da307ef5124269f7dd927c368bbfcd
title: Configure Cookie Duration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_max_cookie_duration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_max_cookie_duration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb119a150d4d598f9b7747d393eac39b482099b552b05b066b11aa2515060b4
description: To limit the number of days Account Engagement stores a customer cookie, you can adjust the duration of visitor_id and pi_opt_in tracking. The default duration is set to 365 days.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure Cookie Duration

To limit the number of days Account Engagement stores a customer cookie, you can adjust the duration of visitor\_id and pi\_opt\_in tracking. The default duration is set to 365 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89025e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89025e59 ">To edit business unit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89025e59 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. For Max Tracking Cookie Duration (days), enter the number of days that you want the cookies to persist.
3. Save your changes.

When visitors and prospects visit a page with your tracking code, their existing cookies are updated to the new duration.