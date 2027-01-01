---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab6e2890989eb265ddfb6059b29e533f4015950a476f791b51e6c79a7d153ab1
title: Make Remote Calls Within Omniscripts from Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_make_remote_calls_from_lightning_web_components_using_the_omniscript_action_framework_18348.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_make_remote_calls_from_lightning_web_components_using_the_omniscript_action_framework_18348.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b493efeb45170c9ced871ecb6899fc5a0a810cd9212c5c2ed6facb01ffc329d5
description: In the standard runtime, make remote calls from a customized Omniscript component or a custom Lightning web component.
products:
  - Omnistudio
release: "264"
---
# Make Remote Calls Within Omniscripts from Lightning Web Components

In the standard runtime, make remote calls from a customized Omniscript component or a custom Lightning web component.

Before you invoke remote calls:

- Deploy the Omniscript customization npm package in the org. See [Set Up Your Environment to Customize Omniscript Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_your_environment_for_customizing_omniscript_elements.htm&release=264.0.0&type=5 "Set up your developer environment by downloading the Omniscript elements that you want to customize and by deploying these elements in a Salesforce org.").
- Migrate the Omniscript custom Lightning web components that extend the omniscriptBaseMixin component. See [Update Omniscript Custom Lightning Web Components and Omniscript Elements Overridden with Customized Components](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omniscript_elements_with_overridden_components.htm&type=5&language=en_US) .
- Extend the omniscriptBaseMixin component. See [Extend the OmniscriptBaseMixin Component](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_omniscriptbasemixin_component_17717.htm&release=264.0.0&type=5 "Enable a custom Lightning web component to interact with an Omniscript by extending the OmniscriptBaseMixin component. The OmniscriptBaseMixin includes methods to update an Omniscript's data JSON, pass parameters, and more.").

## Call from a Customized Omniscript Component

If you’ve extended an Omniscript component (for example, omniscriptText) and not the omniscriptBaseMixin component, get the UUID by using:

`this.scriptHeaderDef.uuid`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

It isn’t recommended to extend the omniscriptBaseMixin component and another Omniscript component to avoid unexpected behaviors.

## Call an Integration Procedure From Lightning Web Components

The `OmniscriptActionUtilsForCore` utility calls the active Integration Procedure named `example_integrationprocedure`, where the type is `example` and the subtype is `integrationprocedure`.

`import OmniscriptActionUtilsForCore from 'c/omniscriptActionUtilsForCore';  this.omniactions = new OmniscriptActionUtilsForCore(this.omniScriptHeaderDef.uuid); this.omniactions.runIntegrationProcedure({     ipName: "example_integrationprocedure",     options: {},     input: {} }).then((result) => {     window.console.log("IP RESULT :");     window.console.log(result); });`

## Call a Data Mapper Extract From Lightning Web Components

The `OmniscriptActionUtilsForCore` utility calls the Data Mapper Extract named `getsomeaccounts`.

`this.omniactions = new OmniscriptActionUtilsForCore(this.omniScriptHeaderDef.uuid); this.omniactions.runDataMapperExtract({     dmName: "getsomeaccounts",     options: {},     input: {} }).then((result) => {     window.console.log("DME RESULT :");     window.console.log(result);   });`

## Call a Data Mapper Load From Lightning Web Components

The `OmniscriptActionUtilsForCore` utility calls the Data Mapper Load named `createaccount`.

`this.omniactions = new OmniscriptActionUtilsForCore(this.omniScriptHeaderDef.uuid); this.omniactions.runDataMapperLoad({     dmName: "createaccount",     options: {},     input: {} }).then((result) => {     window.console.log("DML RESULT :");     window.console.log(result);   });`

## Call a Data Mapper Transform From Lightning Web Components

The `OmniscriptActionUtilsForCore` utility calls the Data Mapper Transform named `transformdata`.

`this.omniactions = new OmniscriptActionUtilsForCore(this.omniScriptHeaderDef.uuid); this.omniactions.runDataMapperTransform({     dmName: "transformdata",     options: {},     input: {         "one" : {             "dataforone" : "ONEE"         },         "two" : {             "datafortwo": "TWOOO"         }     } }).then((result) => {     window.console.log("DMT RESULT :");     window.console.log(result);   });`

## Call Apex From Lightning Web Components

Omniscript’s custom lightning web components now support the Apex imports. See [Import Apex Methods](https://developer.salesforce.com/docs/platform/lwc/guide/apex-import-method.html).

If your custom LWC calls any Omnistudio managed package Apex classes, make sure to replace them with the standard runtime equivalents. Contact Salesforce support for more information.