---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a1f2350d5162cded2cd28d9e805cf8b2c73ad4f61b202f094c77b54274ef9f0
title: Select a Default Visit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_set_default_call_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_set_default_call_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c11d10aadedff589b3b77cee6d871e44d91d7c7cd50ec76a3be009f94bcfe7
description: Select a default visit type to create visits so that each time a user plans a visit, the system creates a visit by using this template.
products:
  - Consumer Goods
release: "264"
---
# Select a Default Visit Type

Select a default visit type to create visits so that each time a user plans a visit, the system creates a visit by using this template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6753e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6753e63 ">To select default visit type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6753e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the weekly view, tap the menu, and then select **Set default call type** for each user.
2. Select a call type, and then save your changes.
    
    The system selects the default template based on the default visit template that you specified in the user agenda. If you didn't specify a template in the agenda, then the system considers the template that you specified at the user level in the sales org.