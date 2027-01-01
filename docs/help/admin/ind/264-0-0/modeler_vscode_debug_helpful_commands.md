---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dcb6cca111cb9786557c6d5cae44ecc2d917e1a5d9142a27da257ad91954624
title: Helpful Commands for the Console Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_debug_helpful_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_debug_helpful_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75323a0e062b6070e7723124346225265a2baceb5623b3ebc84c462dd08830ca
description: These console commands are helpful for debugging your customizations.
products:
  - Consumer Goods
release: "264"
---
# Helpful Commands for the Console Window

These console commands are helpful for debugging your customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in Professional, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Data flows from the data source to the various objects—Business Object, List Object or Lookup Object—to the process, and finally to the UI. To debug an issue, the user must move in the opposite direction—from the UI to the data source. There are two threads: the UI and the framework. To debug the framework (App), you must select the thread as Engine.

| Function | Description |
| --- | --- |
| Framework.getProcessContext(): | Returns the current state of the app by specifying the process that’s running (the modeled process in a process contract), the UI used (modeled UI in a UI contract), the objects in the process, and the data loaded with their state. |
| Framework.getProcessContext().\_\_spec.name: | Returns the name of the current process in use. |
| Framework.getProcessContext().\_\_attachedUI: | Returns the name of the current UI in use. |
| ApplicationContext.get('user'): | Returns the user in context. Shows the business object—BoUser—for the app user. Contracts load the Bo and put the BoUser information into ApplicationContext. ApplicationContext acts as a cache for the currently running app. |
| ApplicationContext.get('user').\_roles: | Returns the roles of the current user. |
| AppManager.sysToggles(): | Returns the list of toggles or picklists available in the framework. Picklists on the platform are defined on dedicated fields. In the offline mobile app, picklists aren’t defined on dedicated fields but use platform metadata. You must define a mapping for the platform picklist to the mobile picklist. Use this command to ensure that the picklist mapping reaches the mobile device correctly. |