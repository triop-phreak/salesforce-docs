---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 67a1ae377d1eb30c9485ca18a4e16971a82e4113b395cb0ef0720b765cf08d89
title: ConnectApi.ContentHubFieldValueInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_content_hub_field_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_content_hub_field_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3caf21e75a123ae022d3b145c7047f2eff0943f55a4c932d8e804ede78481ea3
description: Fields of the item type.
---
# ConnectApi.ContentHubFieldValueInput

Fields of the item type.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d612070e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d612070e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d612070e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d612070e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d612070e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d612070e27 d612070e35" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d612070e29" data-title="Type">String</td>
              <td class="entry" headers="d612070e31" data-title="Description">
                <span class="ph" id="nameDesc"><a name="nameDesc"><!-- --></a>Name of the item field.</span>
                <p class="p" id="nameRestriction"><a name="nameRestriction"><!-- --></a>When updating the
                  metadata of a repository file, only the name field can be updated.</p>
              </td>
              <td class="entry" headers="d612070e33" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d612070e27 d612070e35" data-title="Property">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d612070e27 d612070e35" data-title="Property"><samp class="codeph apex_code">value</samp></td>
              <td class="entry" headers="d612070e29" data-title="Type">String</td>
              <td class="entry" headers="d612070e31" data-title="Description"><span class="ph" id="valueDesc"><a name="valueDesc"><!-- --></a>Value of the item field.</span></td>
              <td class="entry" headers="d612070e33" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d612070e27 d612070e35" data-title="Property">39.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ContentHubItemInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_content_hub_item.htm "Item type ID and fields of the item type.")