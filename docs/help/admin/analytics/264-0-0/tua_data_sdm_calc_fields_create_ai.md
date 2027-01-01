---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 400b3166f03cdcd673fcfa347558a959395b6e29384ff0f2d1e84cf7be751144
title: Create a Calculated Field with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_calc_fields_create_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55392cf30ad063bed518604866e162f78485059c69bdcb3f4b4596809cedbb22
description: You can use Einstein to easily and effectively create calculated fields within Tableau Next.
products:
  - Tableau Next
release: "264"
---
# Create a Calculated Field with Einstein

You can use Einstein to easily and effectively create calculated fields within Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15352e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15352e56 ">To use Suggest Relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15352e56 ">Data Cloud Architect or Data Cloud for Marketing Admin or Data Cloud Marketing Data
              Aware Specialist</td>

          </tr>
        </tbody>
      </table>

Before you begin, turn on **Data Pro - Semantic Authoring AI** in Data 360 Feature Manager. Also, turn on **Turn on Einstein** under **Einstein Setup**. Turning these features on also turns on [Relationship Suggestions](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_create_rel_with_einstein.htm&language=en_US).

1. In Tableau Next, select a data model.
2. From the **New** dropdown, select **Calculated Field**.
3. Under **Draft this Calculated Field with Einstein**, enter a description of what you want the field to calculate and how. The more descriptive you are, the better!
    
    Example: Create a calculated field that shows return on advertising spend for all campaigns, using orders data.
4. Click **Draft with Einstein**.
5. Einstein automatically fills out all of the fields within the calculated field. An icon appears above each field indicating it was generated with Einstein.
6. Review the fields and formula and edit any section according to your needs and then click **Save**. The new calculated field is added to the Semantic Model and you can now use it to create relationships.