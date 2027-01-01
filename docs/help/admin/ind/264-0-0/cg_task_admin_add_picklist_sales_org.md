---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f9c4e6548c99d8002614249dc18f0196be634b5b49686e8b2ff519b373df59
title: Add Sales Org Picklist Values (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_picklist_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05d3cd3ef0347ec683a723deb2db6cabed08ef9054ca190f707b675a3ab157e9
description: To create a sales org, first add values to the sales org picklist. The Sales Organization drop-down list values are retrieved from the predefined picklist values part of the Global Value Set.
products:
  - Consumer Goods
release: "264"
---
# Add Sales Org Picklist Values (Enhanced Model)

To create a sales org, first add values to the sales org picklist. The Sales Organization drop-down list values are retrieved from the predefined picklist values part of the Global Value Set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49943e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49943e61 ">To add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49943e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Picklist Value Sets, and then select **Picklist Value Sets**.
2. From Picklist Value Sets, select **Sales Org**.
3. In the Values section, select **New**, and add the sales org values in the various rows.
4. Select **Add the new picklist values to all Record Types that use this Global Value Set**.
5. Save your changes.