---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc069ca862ad1e39e152a8420c63f48d531cbce1369eba62e1d417a3757459e8
title: Set Up the Data Dictionary App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_datadict_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_datadict_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84f795003d1c0d64fcb87a74b9fa1859b19c68cd952eb4e58fe8cfae5f7e480
description: The Data Dictionary app provides a list of all the available fields in your workspace. Setting up the app involves selecting the fields that you want to view, refining the selected fields, and then reviewing them to make sure that you included the correct fields.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Data Dictionary App

The Data Dictionary app provides a list of all the available fields in your workspace. Setting up the app involves selecting the fields that you want to view, refining the selected fields, and then reviewing them to make sure that you included the correct fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48568e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48568e38 ">To install Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48568e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Install the Data Dictionary app.
    1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
2. Select the types of fields that you want to include in the list. If you want, you can refine your selection.
    1. To exclude invisible fields, toggle **Hide Invisible Fields**.
    2. To exclude fields that don’t have descriptions defined for them on the workspace level, toggle **Hide fields with no description**.
    3. To add an expression column to the table, toggle **Include Expression for Calculated Fields**. This option only appears for fields that contain a calculation, such as calculated measurements.
    4. To apply filters to include or exclude fields with specific names, descriptions, or expression values, toggle on **Filter**. Use this action when including or excluding specific naming conventions. For example, if all old and unused fields are marked as internal, filter by excluding any fields containing the word internal.
3. To preview the fields that were found in your workspace, click **Review**. All the fields appear in a table.
    
    ![View data dictionary preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_preview_datadict.png)
    
    1. To search for a specific field, enter a term in the Search bar (1).
    2. Show or hide field types by selecting the checkboxes of the fields that you want to show (2).
    3. Show or hide columns by selecting the checkboxes of the column names that you want to show (3).
    4. To return to the setup page, click the settings icon (4).
    5. To view updated data, click the refresh icon (5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note The data updates based on the data in the workspace according to this logic:
    
    - If you removed fields from the workspace, they don’t display anymore.
    - If you added a description to a field in the workspace, the description appears in the app.
    - If you updated fields, all the attributes of the fields are updated, except for the descriptions.
    - If you updated the description in the workspace, the new description overrides the description in the app.
    - If you removed the description or changed it, the description remains as it is in the app
4. Click **Finish**