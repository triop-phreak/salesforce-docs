---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d13aa6abba66835b84889b391db3ab122413718baf3b091aa8be1621075fa6d
title: Model and Expose a Salesforce Object on Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_expose_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_expose_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 275f7c3ffaa261e69f22ecba1895efe051e4765f6307a1fb1daaac76ec590515
description: During a store visit, sales reps review and collect data on the store displays and identify whether the displays belong to their company or to a competitor. To visualize and maintain the data on the store displays, create, model, and expose a custom card called Displays on the My Day cockpit of the mobile app by using the VS Code based Modeler. Extend the Display card definition to configure card visibility settings, include an info counter, and add a visual indicator to identify competitor displays.
products:
  - Consumer Goods
release: "264"
---
# Model and Expose a Salesforce Object on Consumer Goods Cloud Offline Mobile App

During a store visit, sales reps review and collect data on the store displays and identify whether the displays belong to their company or to a competitor. To visualize and maintain the data on the store displays, create, model, and expose a custom card called Displays on the My Day cockpit of the mobile app by using the VS Code based Modeler. Extend the Display card definition to configure card visibility settings, include an info counter, and add a visual indicator to identify competitor displays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18255e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18255e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18255e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Install and set up these apps on your machine:

- Consumer Goods Cloud Managed Package
- Consumer Goods Cloud Mobile Sync
- Salesforce CLI with Modeler Plugin
- Git client
- Visual Studio Code
- Visual Studio Code extensions or plugins such as git viewer and SQLite tool

- **[Create a Custom Salesforce Object](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_custom_object.htm&release=264.0.0&type=5)**  
    To store the display information in Salesforce, create a custom object named Display with custom fields.
- **[Distribution and Sync of Display Object](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_distribute_sync_display_object.htm&release=264.0.0&type=5)**  
    Sync the custom object and its fields to the CG Cloud offline mobile app. First add the custom object as a tracked object and then define the rules to sync object data to the mobile app.
- **[Display Object Modeling](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_display_object.htm&release=264.0.0&type=5)**  
    Review the prerequisites before you model a custom cockpit card.