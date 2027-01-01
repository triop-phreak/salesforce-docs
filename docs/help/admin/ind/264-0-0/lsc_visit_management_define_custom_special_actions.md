---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e0d733b0a57daae37906c53bbfdfcbb83d4a8ce4841f1ca2baec6b24e98cfb
title: Define Custom and Special Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_define_custom_special_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_define_custom_special_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5805ed243c5e2ecf79f7b1f08a0cf249a0dd272625b7623c7e519e0ea11e090
description: Configure the unlock action so specific profiles can unlock submitted visits from the desktop site.
products:
  - Life Sciences
release: "264"
---
# Define Custom and Special Actions

Configure the unlock action so specific profiles can unlock submitted visits from the desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23480e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23480e66 ">To configure visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23480e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Define an unlock action for the Web app.
    1. From the App Launcher, find and select **Admin Console**, select **Visit Administration**, and then select **Visit Settings**.
    2. Turn on **Unlock submitted visit** for the relevant profile.
2. To create GoTo actions, see [Create a GoTo Action](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_create_goto_action.htm&release=264.0.0&type=5 "Create a GoTo action to navigate from the Visit record page or list view to a specific section of Visit Engagement.").