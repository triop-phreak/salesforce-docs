---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e87f76517de38d081650651106858d3dd0c292fffbd05eb2a1261c91c3520dfa
title: Configure Mirror Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_configure_mirror_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_configure_mirror_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dc036971a0aeb29514c5549db05e84d148813a9a8b78a1fcd80be1b691f98a5
description: Configure the settings to let your users view events from shared (mirror) territories in the Life Sciences Customer Engagement Calendar.
products:
  - Life Sciences
release: "264"
---
# Configure Mirror Territory

Configure the settings to let your users view events from shared (mirror) territories in the Life Sciences Customer Engagement Calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72924e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72924e68 ">To configure mirror territory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72924e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, [create two custom text fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) in the Territory2 object:

- A field to store the mirror territory. For example, Mirror Territory.
- A field to store the user associated with the mirror territory. For example, Mirror Territory User.

After you create these custom fields, verify that they are added to the territory page layouts. If not, add them to the appropriate layouts.

## Map Mirror Territory Fields

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Territories**, and then select **Territory Management Settings**.
3. For Mirror Territory Field, enter the API name of the custom field from the Territory2 object that contains the information of a mirror (shared) territory.
4. For User Name for Mirror Territory Field, enter the API name of the custom field on the Territory2 object that contains the name of the user associated with the mirror territory.
5. Save your changes.

## Update Territory Records with Mirror Territory Information

1. From Setup, use the Quick Find box to find and select **Territory Model**.
2. In Territory Hierarchy, select the territory for which you want to define a mirror territory.
3. Click **Edit**, and then enter the territory information.
    1. Specify the label for the mirror territory.
    2. If needed, specify the user associated with the mirror territory.
4. Save your changes.