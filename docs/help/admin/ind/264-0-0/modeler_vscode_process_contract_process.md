---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 350296689be3183eb170647062f7620f04db5cedea81fdf28d8cc546b496c660
title: Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba4bfb1f217783a9011ca0b91e2a6674062c0e16900eda77334c9bb9c08cae9e
description: Each process contract has the Process root element and two key node elements — Entry and Body. The process element acts as a parent container for all nodes and defines the attributes that identify the properties of a process.
products:
  - Consumer Goods
release: "264"
---
# Process

Each process contract has the Process root element and two key node elements — Entry and Body. The process element acts as a parent container for all nodes and defines the attributes that identify the properties of a process.

The table lists the nodes and attributes in a Process element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70483e45">Node or Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70483e48">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70483e51">Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70483e54">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>


            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Process node (root) of a process contract.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.@name</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">
              <p>Unique identifier of the process. The name must adhere to
                these
                naming conventions:</p>
              <p style="margin-bottom:0;"><code>&lt;Namespace&gt;::&lt;Processname&gt;&nbsp; - naming convention
                                        (FQN)!?</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.@defaultAction</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Name of the action to be
              run
              immediately after the process initialization.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.@schemaVersion</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Version of the design contract.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.@simpleEditorOnly</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">Yes (Default: "false")</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">
              <p>If this attribute is set to true, the Modeler prevents opening in
                the tree
                editor.</p>
              <p style="margin-bottom:0;">Required
                to use
                the
                features of the framework before Editor
                support is available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.@ignoreMultiViewStack</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">Yes (Default: “false”)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Combobox values:
              true,
              false, and
              [empty].</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.Entry</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Entry node.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.Entry.ProcessContext</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Contains variable definitions.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.Entry.EntryActions</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Contains a list of actions
              run
              after the process initialization.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.Body</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Body node.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.Body.Actions</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">Contains a list of
              the
              actions defined for the process.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.ExitHandlers</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">ExitHandlers node.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e45 ">Process.ExternalEvents</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e48 ">—</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e51 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e54 ">ExternalEvents node.</td>

          </tr>
        </tbody>
      </table>

## Structure of a Process element:

```markup
<Process name="MyApplication::OverviewProcess" defaultAction="ShowOverview" schemaVersion="1.0">
    <Entry>
        <!-- Entry element definition-->
        <ProcessContext />
        <EntryActions />
    </Entry>
    <Body>
        <!-- Body Element definition -->
        <Actions />
    </Body>
</Process>
```