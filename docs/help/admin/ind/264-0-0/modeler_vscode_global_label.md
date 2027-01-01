---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68fe16913128916d11f2aeb56255720d9549bbd8cffd2dfca6726bcfa65eff8a
title: Add a Global Label in Locale Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_global_label.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_global_label.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 501d12f51f7785863ba111414f3c1b361fd75f0b9695691805c66c55cba58d3c
description: The project team maintains and modifies global labels. Only one Global Labels contract is maintained in VS Code based Modeler. You cannot add a new Global Labels contract or delete an existing one.
products:
  - Consumer Goods
release: "264"
---
# Add a Global Label in Locale Contract

The project team maintains and modifies global labels. Only one Global Labels contract is maintained in VS Code based Modeler. You cannot add a new Global Labels contract or delete an existing one. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15731e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15731e54 ">To create a locale contract</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15731e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. Open `Global Labels.globallabel.xml` in your $workspace$/src/Locale folder.
2. Add a label and specify its ID and text attributes in this format.
    
    The `translationStatus` attribute is added or updated after refreshing the locale contract.
    
    `<Label id="" text="" translationStatus="" />`
    
    For example. `<Label id="Report_CallSummary_Facings" text="Facings" translationStatus="1" />` after translating the custom or updated global label strings, add the translated strings manually to the appropriate <language>.locale.xml files and update the translation status to 7 in `Global Labels.globallabel.xml`.
3. Refresh the locale contract. Run this command at the command prompt or in the Terminal window launched from your $workspace/src/Locale directory:`sf modeler workspace refreshLocale`
    
    The new global label entry is added to all the locale contracts in the Locale directory.

- **[Sample Global Label Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sample_global_label_contract.htm&release=264.0.0&type=5)**  
    Here’s a snippet of the global label contract.