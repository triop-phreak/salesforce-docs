---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44c64cd3d5dfb66a659c9548224c40807f558873b0e9786e81d4144a683db941
title: saveCorrelatedListAsync(listObject, nameOfSaveLO, mappingJSON)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_savecorrelatedlistasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savecorrelatedlistasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04ae00e5ebadcb6b8a17d62290ae0fc807b9520aa125aec4d468ab539dbcd2d1
description: Fills the Facade's SQL-Statement buffer with statements must save the list items in the list combined with the list items of the nested lists. Depending on the object status these are INSERT, UPDATE or DELETE statements.
products:
  - Consumer Goods
release: "264"
---
# saveCorrelatedListAsync(listObject, nameOfSaveLO, mappingJSON)

Fills the Facade's SQL-Statement buffer with statements must save the list items in the list combined with the list items of the nested lists. Depending on the object status these are INSERT, UPDATE or DELETE statements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

For saving the nested list objects a third `ListObject` and `ListItem` must be defined. This ListItem contains all the fields required for saving the information to the database. For more information, see Nested List Objects.

For each item of the parent list the function iterates through the items of the nested `ListObject` and combines the data as follows:

- If no mapping is defined the result contains all properties of the parent `ListItem` and the nested `ListItem`, which is also contained in the third `ListItem`. If a property is defined in both list items (parent and nested) the value of the nested `ListItem` is used.
- If a mapping is defined the result contains all properties of the parent `ListItem`, which are also contained in the third `ListItem`. In addition, the properties defined in the mapping are added or overwritten over the values of the parent `ListItem`.

One `ListItem` of the third `ListObject` is created and this single instance of the `ListItem` is used for saving each combined data record. The name of the `ListObject` is needed instead of the `ListItem` to get the data source needed for saving.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18572e133">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18572e136">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e133 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>listObject(ListObject)</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e136 ">Refers to the list you want to save.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e133 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>nameOfSaveLO(String)</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e136 ">Refers to the name of the <code>ListObject</code> to be used
              to save the combined data.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e133 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>mappingJSON(JSON)</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18572e136 ">Refers to the optional JSON-mapping parameters of the nested <code>ListObject</code> to be saved. If a mapping isn’t defined, all
              parameters of the nested <code>ListObject</code> are added to the
              <code>ListItem</code> for saving.
            </td>

          </tr>
        </tbody>
      </table>