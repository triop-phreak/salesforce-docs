---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed3e97a6dcf33e1336bfe91882bed66c9a102d9782be319c07e12e55f3e6d088
title: Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4d66d1503bef4f19464bd50ab50ec5025fab587c842da626c41a0e873c94946
description: Describes the current activity in a process. Action can be event-driven for an event occurrence or for transitions in the process execution flow.
products:
  - Consumer Goods
release: "264"
---
# Action

Describes the current activity in a process. Action can be event-driven for an event occurrence or for transitions in the process execution flow.

The table lists the attributes in an Action element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.64150943396226%">
          <col style="width:18.867924528301884%">
          <col style="width:27.35849056603773%">
          <col style="width:31.132075471698105%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77041e45">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77041e48">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77041e51">Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77041e54">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@name</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">Name of the action</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@actionType</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">
              <p>The ActionType can be:</p>
              <ul>
                <li>LOAD</li>

                <li>SAVE</li>

                <li>CREATE</li>

                <li>VIEW</li>

                <li>LOGIC</li>

                <li>PROCESS</li>

                <li>DECISION</li>

                <li>NAVIGATION</li>

                <li>CONFIRM</li>

                <li>VALIDATION</li>

                <li>MASTER_DETAIL_HANDLER</li>

                <li>END</li>

                <li>SCAN</li>

                <li>PRINTV2</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@call</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">Used only if actionType=LOGIC</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">The value of the call attribute is a fully qualified name of the
              business method or function to be run (called).</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@parameter</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">Used only if actionType=DECISION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">Contains the name of the variable whose values are part of the
              decision criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@type</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">Used only if actionType= LOAD, SAVE, or CREATE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">The value is the object class type of the BusinessObject or
              ListObject to be loaded or saved.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e45 ">@process</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e48 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e51 ">Used only if actionType=PROCESS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77041e54 ">Name of the process to start when this action is run. The value
              is a fully qualified name of a given Process. Example: <code>&lt;Namespace&gt;::&lt;ProcessName&gt;</code></td>

          </tr>
        </tbody>
      </table>

- **[Action Types](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_actiontypes.htm&release=264.0.0&type=5)**  
    List of action types of an action element and their purpose.
- **[Action Sub Elements](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_action_subelements.htm&release=264.0.0&type=5)**  
    Action Sub-elements are available for use with the `<Action>` element.