---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a03550441f8078a52dd58081086eec47e8056bf913969891c768cfd5a5270a27
title: Configure Picklist Values for Summer’22 Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_upgrade_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upgrade_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c227bd46e32cf754604676e5852861525a6729498b5a607960ef4439890f838
description: Add three picklist values to the business area and sales org picklist value sets only when you're upgrading your managed package to Summer’22.
products:
  - Consumer Goods
release: "264"
---
# Configure Picklist Values for Summer’22 Managed Packages

Add three picklist values to the business area and sales org picklist value sets only when you're upgrading your managed package to Summer’22.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Unlimited</strong> and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64695e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64695e60 ">To add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64695e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Picklist Value Sets, and then select **Picklist Value Sets**.
2. Select **Business Area**.
3. In the Values section, select **New**, and add the values 0001, 0002, and 0003 in the rows.
4. Select **Add the new picklist values to all Record Types that use this Global Value Set**.
5. Save your changes.
6. From Picklist Value Sets, select **Sales Org**.
7. In the Values section, select **New**, and add the values 0001, 0002, and 0003 in the rows.
8. Select **Add the new picklist values to all Record Types that use this Global Value Set**.
9. Save your changes.