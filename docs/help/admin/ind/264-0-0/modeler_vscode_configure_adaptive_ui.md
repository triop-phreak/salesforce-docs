---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee39d499ea41e8eeeb5ac9dc91e854623073a2e5821635298d7f3610fdcc5f3a
title: Configure Adaptive UI and Compatibility Modes in Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_configure_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_configure_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ce64414cd276971cff010b4cfa62f0cc170f6a729fd99de0339c37e0df57109
description: Adaptive UI allows you to update the visual look of your screens such as headers, cards, and buttons without having to resize or redesign your existing layouts.
products:
  - Consumer Goods
release: "264"
---
# Configure Adaptive UI and Compatibility Modes in Contracts

Adaptive UI allows you to update the visual look of your screens such as headers, cards, and buttons without having to resize or redesign your existing layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d42140e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42140e60 ">To configure contracts and workspace settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42140e60 ">Admin, Customizer, or Developer</td>

          </tr>
        </tbody>
      </table>

Supported UX Modes (uxMode)   
| Mode | Layout and Sizing Metrics | Schema Compatibility |
| --- | --- | --- |
| Classic UI | Legacy font metrics and em-based widths | `schemaVersion < 2` (Default in mobile runtime) |
| Compatibility | Legacy font metrics and em-based widths | `schemaVersion < 2` (Opt-in) |
| Adaptive UI | New Adaptive UI font and spacing metrics | Required `schemaVersion >= 2` |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Validation Rule:

For Adaptive UI, the schema version must be >= 2. Setting `uxMode="legacy"` or `uxMode="compatibility"` on v2+ contracts causes a build error.

1. Enable Latest XSD Validation.
    
    Set `"USE_LATEST_XSD_VALIDATIONS": true` in $workspace/branch.config.json, then update the workspace definitions:
    
    ```
    sf modeler workspace upgrade
    ```
2. Open the target file in src/ (for example, src/Order/PR/Order\_ItemListTab/Order\_ItemListTab.userinterface.xml) and set the `uxMode` attribute on `<UIDescription>`:
    
    - **Compatibility Mode (v1 opt-in):**
        
        ```
        <UIDescription name="Order::ItemListTab" schemaVersion="0.0.0.5" uxMode="compatibility">
        ```
    - **Full Adaptive UI (v1 upgraded or v2+):**
        
        ```
        <UIDescription name="Call::CreateNewWizardUI" schemaVersion="2.0" uxMode="lumina">
        ```
    - **Legacy Mode (v1 pinned):**
        
        ```
        <UIDescription name="Order::HeaderTab" schemaVersion="0.0.0.5" uxMode="legacy">
        ```
    
    (Use **Ctrl+Space** / **Control+Space** within the attribute quotes for IntelliSense suggestions).
3. Compile contracts to check for schema errors:
    
    ```
    sf modeler workspace build
    ```
4. If errors occur, **Ctrl+Click** (Windows) or **Cmd+Click** (macOS) the error log path to jump to the file, inspect allowed attributes, resolve mismatches, and re-run the build.
5. Launch Local Simulator:
    
    ```
    sf modeler workspace server start
    ```

- **[Rendering Mode Compatibility and Control Catalog](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rendering_mode_compatibility_adaptive_ui.htm&release=264.0.0&type=5)**  
    This catalog outlines rendering behavior, schema prerequisites, and visual changes across Legacy, Compatibility, and Adaptive UI modes. Use this reference to verify control availability when upgrading UI contracts.