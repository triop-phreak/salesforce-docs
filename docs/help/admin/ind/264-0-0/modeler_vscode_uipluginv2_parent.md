---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ae6b8832567caf7002762719bcbfeb7fe40741237f4fbc068d31066475c2498
title: Use UIPluginV2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uipluginv2_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1156ab3d5cb20bd2dedaa4d4647e639ed1d0ad3c3b3d855307dd9bcf8f19ea98
description: A UIPluginV2 is an XML file that contains configurations for HTML, CSS, and JavaScript. You can create a single UIPluginV2 control element within a single occurrence of the Area or Card element. Use the UIPluginV2 control element in UI contracts for customizations, such as display images and text in the Consumer Goods Cloud Offline Mobile App. For example, you can place your logo in the app. However, we recommend that you use UIPluginV2 only if none of the core elements fit your need. Using UIPlugin impacts the runtime and memory because UIPlugin is an iFrame.
products:
  - Consumer Goods
release: "264"
---
# Use UIPluginV2

A UIPluginV2 is an XML file that contains configurations for HTML, CSS, and JavaScript. You can create a single UIPluginV2 control element within a single occurrence of the Area or Card element. Use the UIPluginV2 control element in UI contracts for customizations, such as display images and text in the Consumer Goods Cloud Offline Mobile App. For example, you can place your logo in the app. However, we recommend that you use UIPluginV2 only if none of the core elements fit your need. Using UIPlugin impacts the runtime and memory because UIPlugin is an iFrame.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can reference and use the UIPluginV2 contracts while keeping the existing interface, which was used for the former UIPlugin control. You can create or clone UIPluginV2 contracts, but can’t customize the core contracts. In the UI contract, you can specify the place where the UIPluginV2 control element is to be used. Based on the placement of the control, the other items of the control such as Resource, Binding, and Lists are also defined.

You can place a UIPlugingV2 in the following elements in a UIDescription contract:

- GroupedElementsArea
- SingleElementsArea
- CardContainer

The table describes the attributes supported by the UIPluginControl UI element.

   
| Attribute | Description | Values | Required? |
| --- | --- | --- | --- |
| name | Unique name of the UIPluginControlelement. | Any string | Yes |
| uiPlugin | Name of an existing UI Plugins contract. All the existing UI Plugins contracts that have enabled the UI PluginControl are visible here. | Any string | Yes |

The subelements of a UIPluginV2 are:

- Bindings
- Events
- List

- **[UIPluginV2 Controls](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_framework_changes.htm&release=264.0.0&type=5)**  
    Three framework-based UI controls are available, which are supported in the UI contract both through snippets and standard auto-completion in the XML editor for the UI contract. The CardNoDataMessageUiPlugin, UserWelcomeCardUiPlugin, and VisitDetailsUiPluginneeds UIPlugins are auto-migrated. For any other existing UIPlugins, create a UIPluginV2.
- **[Create a UIPluginV2](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_contract_structure.htm&release=264.0.0&type=5)**  
    Here's the sample contract structure of UIPluginV2.
- **[Reset CSS Styles](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_reset_css.htm&release=264.0.0&type=5)**  
    All web browsers have a set of default styles that are applied to every web page, called the user agent style sheet. To achieve cross-browser consistency, you must override default browser style sheets with their own default styles.
- **[Runtime Changes and Interactions](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_use.htm&release=264.0.0&type=5)**  
    The communication between a UI contract and a UIPluginV2 happens using Bindings and Events.
- **[Limitations](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_limitations.htm&release=264.0.0&type=5)**  
    Learn about the limitations of UIPluginV2.