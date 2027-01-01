---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a7862c33b7fd9de57d353b953d7da88565f2a1a56d8b358dc1bcfe835f3a986
title: Refresh Locale Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_refresh_locale_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_refresh_locale_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4166865db502bf238a123fe4f9c1368d14762134c0af886b6426b6aa83bec06f
description: Refresh a locale contract to synchronize and add new, modified, and missing labels and images to the locale contract.
products:
  - Consumer Goods
release: "264"
---
# Refresh Locale Contracts

Refresh a locale contract to synchronize and add new, modified, and missing labels and images to the locale contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37369e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37369e38 ">To refresh locale contracts:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37369e38 ">Customizer, Admin</td>
          </tr>
        </tbody>
      </table>

The `translationStatus` attribute is set to “1” for each newly introduced line.

Here are a few considerations with respect to refreshing a locale contract:

- If a global label or framework label is deleted from a locale contract, the changes are reinserted into the locale contract when you refresh the locale.
- The refresh process never deletes labels, it only adds the missing ones. If a label is deleted from the global label or framework label, after refreshing the locale contracts, the corresponding label records aren’t be deleted. The label records continue to exist in the locale contracts.

Prerequisites:

- The current folder (`$workspace/src/Locale`) is a valid workspace.
- A successful build was executed.

1. At the command prompt or in a Terminal window, change the directory to the current workspace.
2. To refresh all locale contracts, run: `sf modeler workspace refreshLocale`
    
    To refresh a specific locale, run:`sf modeler workspace refreshLocale -c <language>.locale.xml`.
    
    For example, the command to refresh only the `de.locale.xml`: `sf modeler workspace refreshLocale -c de.locale.xml`.
    
    The backend system finds the label with text=AUTO-GENERATED in the contract and searches for this text in the en.locale and replaces the associated text. If the backend system is unable to find the associated text in the en.locale, then the same text, AUTO-GENERATED, is used. The text replacing process is applicable to all locales except en. The refreshing process does not apply to the framework and global labels as the core design team or project team maintains these labels.