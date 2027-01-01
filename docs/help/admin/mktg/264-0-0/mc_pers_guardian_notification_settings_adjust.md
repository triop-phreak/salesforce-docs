---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65c1f6f91b49c35c599b4c8ae93d03e39a08499e0a67b90bc66be63d98a1f677
title: Adjust Guardian Notification Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_guardian_notification_settings_adjust.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_guardian_notification_settings_adjust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3afa4e165dae2878538623be99209b9e93d49f0b17d5814fbfaa903feb33e458
description: You can adjust Guardian notification settings to customize the email alerts you receive based on what’s most important to you. Guardian automatically sends notification emails to anyone @mentioned using the Add Comment feature for any metrics.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Adjust Guardian Notification Settings

You can adjust Guardian notification settings to customize the email alerts you receive based on what’s most important to you. Guardian automatically sends notification emails to anyone @mentioned using the Add Comment feature for any metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93331e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93331e38 ">To view Guardian data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93331e38 ">All roles</td>

          </tr>
        </tbody>
      </table>

The settings page provides several notification options.

 
| Item | Description |
| --- | --- |
| New Signal Alerts | To receive notifications for new signals each hour Guardian detects a new signal, select the minimum signal level (**Minor**, **Important**, **Critical**). |
| Active Signal Summaries | To receive a summary of all active signals that meet the minimum level you must set the minimum signal level (**Minor**, **Important**, **Critical**) and the frequency (**Daily** or **Weekly**). |
| Topic Comments | Receive an email alert when someone makes a comment on a topic you subscribe to. To subscribe to a topic, select it on the **Topics** tab and click **Subscribe**. |
| Newly Published Campaigns | Receive an email anytime someone publishes a campaign in this dataset. |
| ETL Job | Set the minimum error percentage to receive an email alert when a data feed runs and has the minimum percentage of errors. |
| Segment Export Job | Receive an email alert when a segment export job experiences an error. |

1. To open Guardian, click the purple **Guardian** shield.
2. Click the **Settings** tab.
3. To turn on notifications, select **Enable** or select a specific notification from the list.
    
    Selecting Enable automatically selects the New Signal Alerts and Active Signal Summaries options at the minimum level of **Critical**. You can optionally specify a frequency for Active Signal Summaries notifications. If you don’t specify a frequency, Guardian uses **Daily** (the default) as the frequency.
4. Select any options that you want to track.
5. Save your changes.