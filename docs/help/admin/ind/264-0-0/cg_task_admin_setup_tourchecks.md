---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfc96a3f7ed798d6d9d12fc3bf959b645d29f554f991069b708de7b1ca4b1a6e
title: Set up Tour Checks (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_setup_tourchecks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_tourchecks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26ed5bc065bf1781fe9c1790941bd219a2cbbbb4121ae4abcf2197cad291d5a0
description: Create or update vehicle and safety inspections by using Tour Checks. Direct Store Delivery drivers use these checks for safety and compliance. The driver must perform all vehicle and safety checks at the tour’s start, end, or both. When you manage tour checks for a tour using a tour template, you can configure the usage type. For example, you can set the usage type as start of day or end of day. Drivers can't begin a visit or complete a tour until all the configured checks are done.
products:
  - Consumer Goods
release: "264"
---
# Set up Tour Checks (Enhanced Model)

Create or update vehicle and safety inspections by using Tour Checks. Direct Store Delivery drivers use these checks for safety and compliance. The driver must perform all vehicle and safety checks at the tour’s start, end, or both. When you manage tour checks for a tour using a tour template, you can configure the usage type. For example, you can set the usage type as start of day or end of day. Drivers can't begin a visit or complete a tour until all the configured checks are done.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21374e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21374e63 ">To manage tour checks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21374e63 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

Some of the vehicle checks are:

- Headlights OK?
- Tires OK?
- Brakes OK?
- Safety belts OK?

Examples of safety checks:

- Safety Jacket OK?
- Safety Shoes OK?
- Work Gloves OK?

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note You can’t use an inactive tour check in a tour template and in turn in a tour.

1. From the App Launcher, find and select **Tour Check**.
2. Click **New**.
3. Fill or update the tour check fields such as Check Name, Check Type, and Description.
    
    The check type can be Vehicle Check or Safety Check. You can associate only active tour checks with a tour template.
4. Save your changes.

#### See Also

- [Direct Store Delivery (DSD) Limits](https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_dsd_limit.htm&type=5&language=en_US)