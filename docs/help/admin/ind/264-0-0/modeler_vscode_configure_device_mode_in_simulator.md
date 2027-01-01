---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b32b65a6e3d74d81b2560ee720c02907d197bbeacb7c81d89a190acca6441cb4
title: Configure Device Mode in Simulator App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_configure_device_mode_in_simulator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_configure_device_mode_in_simulator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d5a086ffabac96f0d72dc330f2ac25a7b04dd73197fa5f17afa6320a96e7d52
description: The CG Cloud offline mobile app is supported on different models of mobile devices and tablets. In the simulator app, you can select a mobile device type and test how the CG Cloud offline mobile app renders on the device.
products:
  - Consumer Goods
release: "264"
---
# Configure Device Mode in Simulator App

The CG Cloud offline mobile app is supported on different models of mobile devices and tablets. In the simulator app, you can select a mobile device type and test how the CG Cloud offline mobile app renders on the device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65779e31">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65779e31 ">To customize CG Cloud offline mobile app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65779e31 ">Customizer, Developer</td>
          </tr>
        </tbody>
      </table>

You can select a device type and the screen orientation as landscape or portrait in the simulator app. To view the simulator app in an iPhone mode, perform these steps.

1. Open the simulator app in an incognito window in the Chrome browser and switch to Chrome debugger mode.
2. To open the list of supported devices, click **Dimensions**.
3. Enable device mode and select an iPhone model. For example, iPhone 12.
    
    ![Shows the device options for simulator app in Chrome Debugger.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_configure_simulator_app_device_mode.png)
4. Refresh the app tab in Chrome.

When you view the app in iPhone 12 mode, three display records appear without description, as configured in the UI contract definition for phone layout.

![Simulator ap view resized to iPhone layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_simulator_app_in_iphone_mode.png)