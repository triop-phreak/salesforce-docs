---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fdbc83b87981778e3c513f1bad5bb75d0cc850d7309c245cb9e4a3b8ba2fa98
title: Create a Semantic Model from an Apache Ossie File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_osi_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_osi_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bedbe24f3c71ef0c0ee21eca2b4d13d1ea6ffcdcc821bafdb128195f88f55fb2
description: Prepare an Apache Ossie file, convert it, and create a semantic model for Tableau Next and Agentforce.
products:
  - Data 360
release: "264"
---
# Create a Semantic Model from an Apache Ossie File

Prepare an Apache Ossie file, convert it, and create a semantic model for Tableau Next and Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3030e59">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3030e65">To do this</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3030e68">Permission</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="To do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e59 d3030e65 ">Create the semantic model from an Ossie file</td>

            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e59 d3030e68 ">Data 360 Architect AND Semantic Models object</td>

          </tr>
        </tbody>
      </table>

Before you convert the Ossie file, prepare Data 360 so the datasets, API names, and your access match the file.

- Make the data for every dataset available in Data 360. Ingest the data, or access it with Zero Copy Data Federation.
- Match each object API name and field API name in the Ossie file to the API names in Data 360 Data 360.
- Use a login that can access every object and field that the model uses.

Apache Ossie was formerly called the Open Semantic Interchange (OSI). [Apache Ossie in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_osi_support_tab_semantics.htm&release=264.0.0&type=5 "Tableau Semantics creates a semantic model from an Apache Ossie file so that tools that support Ossie use the same definitions.") describes which definitions the Salesforce translator writes, and which ones you add to the Ossie file.

The export, the converter, and the create request run outside the semantic model builder. They run in the infrastructure that your company manages.

1. Prepare the Ossie File
    1. Translate the external semantic model into an Ossie file. Use the converter owned by that vendor. The converters are in the apache/ossie-converters repository. For Snowflake, create the Ossie file in the Snowflake product (Preview). For dbt or Databricks, use that vendor's converter in the repository. The result is one Ossie file.
    2. Set each dataset source to the Data 360 object API name. If the model uses a data space other than “default”, then add that data space in the `SALESFORCE` extension.
    3. Translate the Ossie file into JSON that Tableau Semantics can use. Use the Apache Ossie Salesforce Converter, and build it from source. The converter writes one JSON file. Ossie metrics become calculated measurements when the formula uses a supported dialect. Calculated fields become calculated dimensions only when they use the `TABLEAU` dialect.
    4. Validate the JSON file in a test org before you deploy it.
2. Create the Semantic Model
    1. Create the semantic model with the Tableau Semantics Connect API.
        
        The request body is the JSON file from the Apache Ossie Salesforce converter. The request creates the semantic model in the org where Data 360 is enabled.
    2. Finish the semantic model.
        
        Open the semantic model. Change a field from a dimension to a measure, or the other way, only when the converter's choice is incorrect. Add a calculated field or metric only when the converter didn’t translate it. Create Tableau Next metrics in Tableau Semantics. The converter doesn’t create them.
    3. Query the semantic model. Use the model the same way that you use any other Tableau semantic model, in Tableau Next and with Agentforce.

Tableau Semantics doesn’t sync this model with the external semantic model. To bring in a later version of the external definitions, repeat the export, convert, and create steps.