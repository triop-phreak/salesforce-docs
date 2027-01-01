---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08c6213d068f97f28b98fbf8477dc7ffbce6fa49d434ae264838e0427f1acb0e
title: Calculate Waste Footprint Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_waste_footprint_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_waste_footprint_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ed0fcff85aac75a6e543d193935ca2d963b5557260c7716cc1a22b8d71273ec
description: Aggregate the waste quantity grouped by waste type and disposal type, which is generated either as part of operations or during the end-of-life of a product.
products:
  - Net Zero
release: "264"
---
# Calculate Waste Footprint Items

Aggregate the waste quantity grouped by waste type and disposal type, which is generated either as part of operations or during the end-of-life of a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43316e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43316e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43316e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

These waste footprint items fields are calculated based on the values you enter and the emissions factors:

- Disposed Waste Quantity in Tonnes
- Disposed Waste Quantity Percentage

For more information about calculations used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).