---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55945aff7b226b7c751b7a192a056ff827a7e2c57b3f527559321b9affe8cbd0
title: Live Reports and Communication with Third-Party Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_live_reports_and_communicate_with_third_party_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_live_reports_and_communicate_with_third_party_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310affc8c4bf225bf90c3d34ecef8aaf87c1e2050f4f4882b707bb9e2ba745f2
description: Build and show charts on the Consumer Goods offline mobile app by using UIPluginV2 controls in Visual Studio Code-based Modeler. Also, create buttons that open other allowlisted apps from the offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Live Reports and Communication with Third-Party Apps

Build and show charts on the Consumer Goods offline mobile app by using UIPluginV2 controls in Visual Studio Code-based Modeler. Also, create buttons that open other allowlisted apps from the offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Visual Studio Code-based Modeler offers various options to customize the Consumer Goods offline mobile app’s UI, processes, and business logic. For example, you can create UIPluginV2 controls in the Modeler to build and show charts on the app.

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.live_reports_prerequisites.htm&release=264.0.0&type=5)**  
    Create the Displays custom card in Your Day cockpit.
- **[Create a UI Plugin to Show Charts](https://help.salesforce.com/s/articleView?id=ind.create_a_ui_plugin_to_show_charts.htm&release=264.0.0&type=5)**  
    Create a Competitor Rate custom report on the CG offline mobile app to show the competitor rate of the available displays in a store. Configure the JavaScript implementation of the UIPluginV2 contract to define the properties, labels, libraries, HTML, and CSS.
- **[Cockpit Cards Configuration](https://help.salesforce.com/s/articleView?id=ind.cockpit_cards_configuration.htm&release=264.0.0&type=5)**  
    Define a binding in the app UI for each of the properties that you specify in UIPluginV2. Create a cockpit card on the Your Day screen or the User Cockpit of the CG offline mobile app to show charts and reports. Test the cockpit card on a mobile device. Then, debug to find and fix errors.
- **[Third-Party App Launch Button](https://help.salesforce.com/s/articleView?id=ind.third_party_app_launch_button.htm&release=264.0.0&type=5)**  
    Create buttons on the display record pages of the Consumer Goods offline mobile app to open third-party apps. When sales reps open other apps along with the CG offline mobile app on their mobile device, they can handle multiple business processes simultaneously. This capability improves their productivity and efficiency. Create business logic methods to determine the button’s visibility and to ensure that you open the desired app. Create an event handler for the button click event and test the results on a mobile device.

#### See Also

- [Use UIPluginV2](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_parent.htm&type=5&language=en_US)
- [Model and Expose a Salesforce Object on Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_expose_custom_object.htm&type=5&language=en_US)