---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e20a04596c22c588553f7e9e90a8d73d14e0288fc0298c988f81e5e26cb2890
title: Enable the Adaptive UI Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_enable_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_enable_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc1b1206865c6386d046e6679bd88e2b9c8d20ac76e901b56e90f440367149d4
description: To enable Adaptive UI, configure user permissions, turn on framework features, and update custom process contracts to support the new UI descriptions.
products:
  - Consumer Goods
release: "264"
---
# Enable the Adaptive UI Experience

To enable Adaptive UI, configure user permissions, turn on framework features, and update custom process contracts to support the new UI descriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From Setup, search and go to Custom Metadata Types.
2. Go to Sync Feature Setting and click **Manage Records**.
3. Edit **Use mobile enhanced** (ID - `MOBILE_ENHANCED_UX`) and update JSON Settings to:
    
    ```
    {"enabled":true, "enabledOption":"enabledForAll", "grantedUsers":null}
    ```
4. Save your changes.
5. Configure Custom Contracts:
    1. In process contracts (for example, Application\_StartProcess.processflow.xml), request Adaptive UI before any VIEW action is executed:
        
        ```
        <Action name="RequestLuminaUx" actionType="LOGIC" call="UxManager.setLuminaRequested">
          <Parameters>
            <Input name="value" value="1" type="Literal" />
          </Parameters>
          <TransitionTo action="ShowDashboard" />
        </Action>
        ```
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)
        
        Important
        
        - The first request sets the configuration for the rest of the application session. Any subsequent call to `UxManager.setLuminaRequested` is ignored.
        - If a VIEW action runs before any request is made, Adaptive UI is permanently disabled for that session, and later requests will have no effect. Therefore, ensure the request is placed in a process that executes prior to the first VIEW action.
    2. In UI action nodes (for example, Application\_CockpitProcess.processflow.xml), specify `UIDescriptionLumina` for Adaptive UI alongside legacy `UIDescription`:
        
        ```
        <Action name="showCockpit" actionType="VIEW">
          <UIDescription>Application::CockpitUI</UIDescription>
          <UIDescriptionLumina>Application::HomePageUI</UIDescriptionLumina>
        </Action>
        ```
    3. Declare `schemaVersion="2.0"` in UI contracts using Adaptive UI components.
6. Build and Deploy:
    1. Build contracts:
        
        ```
        sf modeler workspace build
        ```
    2. Start simulator:
        
        ```
        sf modeler workspace server start
        ```
    3. Generate package:
        
        ```
        sf modeler workspace package
        ```
    4. Import and assign via Sync Management app.