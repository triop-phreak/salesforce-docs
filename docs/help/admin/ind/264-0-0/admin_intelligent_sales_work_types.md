---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edcc6db7479d65e60d25db5767232e2f36e5ac9d70bfd2650373c309712c4d04
title: Set Up Work Types for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 939945df1d310d2cde7040e7df730e01d21ecaf6d09dac317961f2b3a1c0abde
description: Use work type records to create visit types. Work types determine the kind of visits that are created using the New Visit Flow on the Intelligent Sales home page. You can create work types for surgical case visits, cycle count visits, or blind cycle count visits. The work type used to create a visit also determines whether that visit is factored into product shortfall projections.
products:
  - Life Sciences
release: "264"
---
# Set Up Work Types for Visits

Use work type records to create visit types. Work types determine the kind of visits that are created using the New Visit Flow on the Intelligent Sales home page. You can create work types for surgical case visits, cycle count visits, or blind cycle count visits. The work type used to create a visit also determines whether that visit is factored into product shortfall projections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218037e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218037e66 ">To add a work type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218037e66 ">Create on work type</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If these fields are not aleady visible, add the **Is Used For Inventory Projection**, **Cycle Counting**, and **Blind Cycle Counting** fields to the Work Type page layout. Make sure the field-level security for these three fields is set to visible for your users.

1. From Setup, enter Intelligent Sales Settings in the Quick Find box and select **Intelligent Sales Settings**.
2. Click **New Work Type**.
3. Enter a name, estimated duration, and duration type for the work type.
4. If you’re creating a work type for surgical cases, select **Is Used For Inventory Projection**. If the work type is for cycle counts, leave this checkbox unselected.
5. If you’re creating a work type for cycle counts, select **Cycle Counting**. If the work type is for surgical cases, leave this checkbox unselected.
6. If you’re creating a work type for blind cycle count, select **Blind Cycle Counting** after you select **Cycle Counting**.
7. Save your work.