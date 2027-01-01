---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53705abea158b8202c69b7b22ef0baeb5020e96312f404467114dbc4e496385a
title: Enable or Disable Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bc214c3ad8c58a0a5ca787de5eba45f7805ac437df8c3e9185140fc2b8da2d
description: After you complete the Einstein Activity Capture setup flow, the feature is turned on. However, you can turn it on and off, as needed.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable or Disable Einstein Activity Capture

After you complete the Einstein Activity Capture setup flow, the feature is turned on. However, you can turn it on and off, as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86582e134">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86582e134 ">To enable or disable Einstein Activity Capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86582e134 ">Customize Application OR Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86582e134 ">To view the Einstein Activity Capture setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86582e134 ">
              <p>View Setup and Configurations </p>
              <p>and</p>
              <p style="margin-bottom:0;">Customize Application OR Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note When Einstein Activity Capture is on, you can’t use the Related Lists activities view.

Before you turn off Einstein Activity Capture, consider these key things.

- Einstein Activity Capture and related features become unavailable but your settings and configurations are preserved.
- Synced email and calendar accounts are disconnected for Einstein Activity Capture users. If users have both Einstein Activity Capture and Inbox, the email and calendar account stays connected for Inbox.
- Contacts and events stop syncing for all users.
- Emails and events that were captured previously are hidden from the activity timeline and Salesforce calendar, but the data is still stored.
- You can turn Einstein Activity Capture back on and reconnect accounts at any time.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important If you use Activity Metrics, or are in the process of migrating to Sync Email as Salesforce Activity, contact Salesforce Customer Support to disable Einstein Activity Capture.

1. From Setup, enter Einstein Activity Capture in the Quick Find box, and then select **Settings**.
2. Click the **Settings** tab.
3. If Einstein Activity Capture is configured, it's on. To disable it off, turn off the feature in the General section, and confirm your changes.
4. To turn Einstein Activity Capture back on, go to the **Settings** page and turn on the feature.

#### See Also

- [Set the Default Activities View](https://help.salesforce.com/s/articleView?id=xcloud.customize_records_record_activities_view_set.htm&type=5&language=en_US)
- [Try Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=000384902&type=1&language=en_US)