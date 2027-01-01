---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde3e62875959a514c99796d328351b1d76f46b90b3c3ef7bbf7058bd654796b
title: Considerations, Limitations, and References for a Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b755c554c9cf93b30a69c5d274c9243c702d8ecdd4aba0c5b82b4548e69053
description: There are certain standard checks to be performed for each node while creating, cloning, or modifying a process contract.
products:
  - Consumer Goods
release: "264"
---
# Considerations, Limitations, and References for a Node

There are certain standard checks to be performed for each node while creating, cloning, or modifying a process contract.

Ensure that:

- Each node has all the mandatory Attributes and Subnodes.
- Each does not have any unknown Attributes and Subnodes.
- Each node conform to the multiplicity of nodes.
- For each Attribute, the content is matched with the defined data type.

This table lists all other validations for Process Contracts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.985507246376812%">
          <col style="width:71.01449275362319%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e53">Sections</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e55">Validations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">Process.Entry.ProcessContext.Declarations.Declaration.name</td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">
              <p>Declaration node name is unique in the list of all node names and
                can’t be:</p>
              <ul>
                <li>"get" + name of any another node</li>
                <li>"set" + name of any another node</li>
                <li>protected FW Method Names</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">
              <ul>
                <li>Process.Entry.EntryActions.Action.name</li>
                <li>Process.Body.Actions.Action.name</li>
              </ul>
            </td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">
              <p>Action name is unique in the list of all node names for:</p>
              <ul>
                <li>Entry.EntryActions</li>
                <li>Body.Actions</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">Process.Body.Actions.Action.Events.name</td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">Event name is unique in the list of all names per action.</td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">
              <ul>
                <li>Process.Body.Actions.Action.Events.action</li>
                <li>Process.Entry.EntryActions.Action.TransitionTo.action</li>
                <li>Process.Body.Actions.Action.TransitionTo.action</li>
                <li>Process.Body.Actions.Action.Case.action</li>
              </ul>
            </td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">Action with the given name exists in the process.</td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">
              <ul>
                <li>Process.Entry.EntryActions.Action.Return.name</li>
                <li>Process.Body.Actions.Action.Return.name</li>
                <li>Process.Body.Actions.Action.MasterList.name</li>
                <li>Process.Body.Actions.Action.DetailObject.name</li>
              </ul>
            </td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">Declarations.Declaration with the given name exists in the
              process.</td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">
              <ul>
                <li>Process.Body.Actions.Action.Case.name</li>
                <li>Process.Body.Actions.Action.Cases.Case.name</li>
              </ul>
            </td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">Case name is unique in the list of all Case names of the
              action.</td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">
              <ul>
                <li>Process.Body.Actions.Action.@process</li>
                <li>Process.Body.Actions.Action.Parameters.Processes.Process.@process</li>
                <li>Process.Entry.EntryActions.Action.Parameters.Processes.Process.@process</li>
              </ul>
            </td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">A process can be used as an attribute within an action element.
              The process has a valid process reference in the module.</td>
          </tr>
          <tr class="">
            <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e53 ">Process.Body.Actions.Action.UIDescription</td>
            <td data-label="Validations" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e55 ">UIDescription node references a valid user interface in the
              module. </td>
          </tr>
        </tbody>
      </table>

Sample references from and to Process Contracts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e151">From</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e153">To</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e155">Path</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17118e157">Annotation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e151 ">Process</td>
            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e153 ">UserInterface</td>
            <td data-label="Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e155 ">Process.Body.Actions.Action.UIDescription.#Value#</td>
            <td data-label="Annotation" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e157 ">UserInterface associated with Process.</td>
          </tr>
          <tr class="">
            <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e151 ">Process</td>
            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e153 ">BusinessObject / ListObject / ListItem / LookupObject / Domain
              (including nested SimpleProperties of BO / LO / LU)</td>
            <td data-label="Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e155 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">Process.Entry.ProcessContext.Declarations.Declaration.type
(
Process.Entry.EntryActions.Action.Parameters.Input.value
Process.Entry.EntryActions.Action.Return.name
) only indirectly
</code></pre>
            </td>
            <td data-label="Annotation" class="slds-cell-wrap" style="vertical-align:top;" headers="d17118e157 ">BusinessObject / ListObject / ListItem / LookupObject / Simple
              variable</td>
          </tr>
        </tbody>
      </table>