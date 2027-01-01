---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b746c27823dbdcf66449ed2ea413fbfc837631a612691e85cb1cc1dc44f16c27
title: Create a Calculated Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_setup_calc_mgmt_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f776f5ad6e77a3f21552c7ede5f77c2b3e538c53e45ac8a1777b64b8b056e87
description: Create calculated dimensions on top of existing data so you can refer to them from different tabs. You can also create calculated dimensions from a widget on a dashboard page. Calculated dimensions created from widgets appear in the calculated dimension part of the Setup tab.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Calculated Dimension

Create calculated dimensions on top of existing data so you can refer to them from different tabs. You can also create calculated dimensions from a widget on a dashboard page. Calculated dimensions created from widgets appear in the calculated dimension part of the Setup tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7202e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7202e54 ">To Create a Calculated Dimension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7202e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note You can create up to 20 additional calculated dimensions at one time per business unit. This number does not include the available pre-canned dimensions.

1. From Analytics Builder, select **Intelligence \[Datorama\] Reports**.
2. Select the **Setup** tab.
3. Expand **Calculated Dimensions** and click **Create Calculated Dimensions**.
4. Define your calculated dimension:
    
    In the **General** section:
    
    - Name your calculated dimension.
    - Select the type of calculated dimension you want to create:
        
        - **Text** — Appears as a string (numbers appear as numbers not text).
        - **Number** — Appears as a number.
        - **Date** — Appears in a date format (according to your settings).
        - **Link** — An active link.
        - **Image** — Appears as a thumbnail.
        - **Video** — Appears as a link to the video in a new browser tab.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
        
        Note The ‘type’ affects the formats available in the dashboard widget settings, in most cases, you should set the type to Text.
    - Add a description of the calculated dimension.
    
    In the **Advanced** section, you can define advanced settings such as:
    
    - **Related Measurement** — Select a measurement that is linked to your calculated dimension’s formula, to enable you to populate lists with calculated dimension values - for example, you have a calculated dimension that returns Email Name with the related measurement of Clicks. When this calculated dimension is used in a widget, the returned Email Name values will only be of emails that had at least 1 click within the date range that the page is filtered on. If no related measurement is used, all Email Names are returned, including those without clicks.
    - **Invisible Dimension** — Select this checkbox to hide any widget that contains this calculated dimension from users who do not have the ‘Create and Edit’ permission.
    
    In the **Expression** section, insert the expression you want to base the calculated dimension on. For example, if your customer's Email Names consist of multiple concatenated values, you can create calculated dimensions to extract these values and create fields out of them using the formula: `EXTRACT([Email_Name],'_',1)`.
    
    On the right-side menu, use the list of available dimensions and functions to create your expression. Click on a function to add it to your expression or start typing for auto-complete. You can use any of the available functions together with any of your available fields.
    
    You can also use any of these options that appear at the bottom of the expression screen:
    
    - **Full Screen** — Click here to view the Expression section in full-screen mode.
    - **Auto Format** — Click here to format your code into the standard correct structure.
    - **Comment** — Click here to enter a comment within your expression.
    - **Uncomment** — Click here to remove your comment from the expression.
    - **Code Validation** — Click here to validate that your expression is accurate.
    - **Test** — Click here to test your expression.
5. Click **Save**.