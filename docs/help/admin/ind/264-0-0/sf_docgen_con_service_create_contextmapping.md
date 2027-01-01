---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8ab5c5d1de9e93bf0dfbca1071aee8622a3571e8876af208780e301d1e81062
title: Create a Context Mapping for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_create_contextmapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_contextmapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 359de4fda881df422859feb877d17fc3821ff48dd0c22859bb9836d1eefeee92
description: Configure a context mapping to link nodes and attributes from your context definition to Salesforce fields and objects. These mappings allow document templates to populate tokens with runtime values from related records.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Context Mapping for Document Generation

Configure a context mapping to link nodes and attributes from your context definition to Salesforce fields and objects. These mappings allow document templates to populate tokens with runtime values from related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19758e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19758e71 ">To create Context Mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19758e71 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

**Prerequisite:** Before you create a context mapping, make sure your context definition is complete and saved.

1. From Setup, in the Quick Find box, find and select **Context Mappings**.
2. Select the context definition that you want to add a mapping to.
3. On the Context Definition Details page, go to the Map Data tab, and click **Add Mapping**.
4. Specify the mapping details for hydration mapping.
    1. Give your mapping a name.
    2. Provide a **Description**. Enter additional details about the context mapping if necessary.
    3. To set this mapping as your default, select **Mark as Default**.
        
        At least one hydration mapping must be set as default under each context definition.
    4. Click **Next**.
5. To determine the mapping type, select **Hydration** as the mapping intent.
6. To begin mapping, click **Map**.
    
    You’re directed to the Context Mapping builder page to begin mapping your nodes and attributes.
7. To continue mapping, see[Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
8. Save your changes.

After defining your context mapping and its structure, return to the context definition and activate it so it can be used in your document template.

#### See Also

- [Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US)
- [Activate a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US)
- [Example: Generating a Contract Document by Using Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_one.htm&type=5&language=en_US)
- [Example: Generating a Proposal from a Quote by Using Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_two.htm&type=5&language=en_US)