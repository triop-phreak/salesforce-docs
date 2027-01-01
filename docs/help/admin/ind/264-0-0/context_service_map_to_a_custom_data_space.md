---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62006b195883ea2ad2d3f64b976608e4d4e0b39b14e50aba2664a19493b4fae7
title: Map to a Custom Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_map_to_a_custom_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_map_to_a_custom_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30eed0a886794966491e5aed3a3fe60791edd12cc53e7510071cab738565b4bd
description: For extended context definitions, switch mapped Data Model Objects (DMOs) from the default Data Space to corresponding DMOs in a custom Data Space in your org.
products:
  - Manufacturing
release: "264"
---
# Map to a Custom Data Space

For extended context definitions, switch mapped Data Model Objects (DMOs) from the default Data Space to corresponding DMOs in a custom Data Space in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service and Data 360 are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6503e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6503e76 ">To switch to custom data space:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6503e76 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Context Definitions**.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
    
    Note The custom definition must already be mapped to DMOs in a default Data Space.
    
    On the Custom Definitions tab, select the context definition for which you want to switch from the default Data Space.
3. Click the Map Data tab.
4. To create a new mapping, under the Data Space Mapping column, click **Select Dataspace**.
5. Enter a Context Mapping Name.
6. Select either **One data space for all DMOs** or **Individual data space for each DMO**.
7. In **Select Target Data Space**, select the Data Space that contains the corresponding DMOs.
8. Click Create New Mapping.

A new context mapping is created. To switch to the new mapping, set it as the default mapping for this context definition. The previous mapping is retained in your org.