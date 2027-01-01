---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8257a35aaf512d4deecfbeaf57cfe7d0f2bc0febae9dc11ff6bd40b836447062
title: Assign a Child Promotion Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_child_promotion_templates_promotion_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_child_promotion_templates_promotion_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1eb4dc171944067daf94187ec2a4684706999119c0e22832011b0e5de62a9b5
description: Use child templates to derive promotions from promotions that are created using the parent promotion template.
products:
  - Consumer Goods
release: "264"
---
# Assign a Child Promotion Template (Enhanced Model)

Use child templates to derive promotions from promotions that are created using the parent promotion template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51824e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e64 ">To assign child promotion templates to promotion templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotion Templates**.
2. Select a template.
3. In the Child Promotion Templates related list, click **New**.
4. Find and select a child promotion template.
5. In the Copied Components field, select one or more components, such as Tactics and Tactic Products, from the Available list, and then move the components to the Chosen list.
    
    The chosen components are copied to the child promotion when a promotion is derived.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note The Tactic Condition Creation Definition (TCCD), Notes, and Manual Input components apply only to Trade Promotion Management.
6. Save your changes.