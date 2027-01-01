---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf7d2866b62b0fabd22d6ce814b762ecd1a586e83a0cb90a8020d70470254f1d
title: Select a Default Visit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_default_visit_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_default_visit_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8af48672e5ab0a414729367b679fadcd16a721c29a971e60493fc1fed9a71a
description: Select a default visit type to create visits so that each time a user plans a visit, the system creates a visit by using this template.
products:
  - Consumer Goods
release: "264"
---
# Select a Default Visit Type

Select a default visit type to create visits so that each time a user plans a visit, the system creates a visit by using this template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10511e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10511e53 ">To create visits from the mobile app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10511e53 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

1. In weekly view, tap the menu and select **Set Default Call Type** for each user.
2. Select a call type, then save your changes.

The system selects the default template based on the default visit template that you specified in the user agenda. If you didn't specify a template in the agenda, then the system considers the template that you specified at the user level in the sales org.