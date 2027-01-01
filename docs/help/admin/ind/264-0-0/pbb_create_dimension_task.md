---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34561e328185e6c3b95ff945b9b2082c8b5ddbdbaa5e4fb79170242984999d4f
title: Create a Dimension for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_dimension_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_dimension_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 698bde3823d80f3eae84e33730c5dcc71477e1dfbafb50ebcbde1e27145a139a
description: Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.
products:
  - Manufacturing
release: "264"
---
# Create a Dimension for Program Based Business

Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106821e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106821e69 ">To create dimensions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106821e69 ">Advanced Account Forecasting permission set</td>

          </tr>
        </tbody>
      </table>

The Manufacturing Program Forecast Fact, Manufacturing Program Variant Forecast Fact, and Manufacturing Program Component Forecast Fact objects include predefined dimensions for your use. To associate a new dimension with a forecast set, first create the dimension and specify its source object.

1. From Setup, in the Quick Find box, enter Manufacturing, and then select **Advanced Account Forecasting**.
2. Navigate to the Dimensions tab.
3. Click **New**.
4. Specify a name and source object for the dimension. For example, create a dimension called Manufacturing Location with a source object such as Manufacturing Program Component Forecast Fact.
5. To create additional dimensions, repeat these steps.
    
    ![create new dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_new_dimension.png)
6. Save your work.