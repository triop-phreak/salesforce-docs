---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7baccd551bf3eea976ffaa8799183809be2f3fe1d228619bdffffef4a6d7983c
title: Create a New URL Unfurling Slack Record Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_unfurl_record_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_unfurl_record_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56e09b8cbfe16feb866e2c7689710ff1722712ed9c98e74fc24042fcf3174f95
description: Create a Slack Record Layout to use to preview a Salesforce record in a Slack message when a record link is shared.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a New URL Unfurling Slack Record Layout

Create a Slack Record Layout to use to preview a Salesforce record in a Slack message when a record link is shared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10519e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10519e49 ">To connect Salesforce for Slack to a Salesforce org:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10519e49 ">Connect Salesforce with Slack</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Object Manager, select **Account**, and then select **Slack Record Layouts**.
2. Click **New**.
3. Select **URL Unfurling Layout** and then **Next**.
4. From the New Slack Record Layout window, in the Layout Name field, enter Account Layout. In the API Name field, the name Account\_Layout is entered for you.
5. In the Available list of fields, select **Account Record Type**, **Annual Revenue**, and **Phone**, then move them to the Selected list.
6. Click **Next**.
7. From the Assign Layouts window, select **Profile** to select all profiles for the new Account Layout.
    
    Creating record layouts for every profile, record type or object isn’t required for your app to work. If a Slack Record Layout isn’t assigned, it defaults to a compact layout.
8. Click **Done**.
9. Select **Slack Record Layout**.
10. Click **Done**.