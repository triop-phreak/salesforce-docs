---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d409b2e19db8e98a341e08c53aa622f74625577ae442a7bf287c79bcbb7165d
title: Summer ’25 (API Version 64.0)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_versioned_updates_64.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_versioned_updates_64.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7108c846efd9bc7b12fc6f07706caa98fe0cb13c12cf48f63482b3e24c7badc
description: These updates affect only flows that are configured to run on API version 64.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Summer ’25 (API Version 64.0)

These updates affect only flows that are configured to run on API version 64.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Use the Is Null Operator with Boolean Screen Components in Conditional Visibility Expressions

Now you can use the Is Null operator when referencing Checkbox and Toggle screen components in a conditional visibility expression. Previously, expressions with the Is Null operator didn’t identify when Boolean screen components were null. See [Conditionally Show Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_conditional_visibility.htm&type=5&language=en_US).

## Track Changes Between Flow Versions More Easily

With this versioned update, Salesforce sets location values to 0 in a flow XML file when the flow is saved in auto-layout. Previously, locationX and locationY fields were updated, and caused cluttered comparisons, making it hard to identify actual changes. Now, you can focus on real updates, enhancing productivity and code review efficiency.

For example, without this update, you add a new Decision element to a complex flow. When you save the flow in auto-layout, the change also triggers updates to the locationX and locationY fields for every element in the flow. The changes clutter the XML and obscure your actual changes. With this update, those fields are consistently set to 0, resulting in cleaner flow XML and more transparent version comparisons.

## Repeater.AddedItems Collection Contains Empty Instances Even When Child Components Have No Selections

For flow screens created with API version 64.0 and later, when a child component such as a Lookup component is added to a Repeater component, the `Repeater.AddedItems` output collection contains an empty repeater instance. This `Repeater.AddedItems` collection is not empty even if a user doesn’t make any selections from the child component at run time because the Repeater component loads with an initial Repeater instance when the user first accesses the screen. To determine if the `Repeater.AddedItems` output collection contains any child component information, iterate through the `Repeater.AddedItems` output collection and check the contents of the loop variable using a Decision element with manually set conditions. If the value of loop.lookUp.recordId (when the child component in the Repeater is a Lookup) is null, then there’s no child component information, but rather an empty repeater instance. Alternatively, make user input for the child component required to avoid an empty repeater instance.

## Screens Show Fields from Retrieved Custom Metadata and Custom Settings Records

In flows that run on API version 64.0 and later, a screen can show fields from custom metadata type records and custom setting records that a Get Records element retrieves. The screen shows these fields even when the running user doesn’t have access to them. Previously, in flows that run on API version 63.0 and earlier, the screen returned an error for those fields when the running user lacked access to them.

Flows can read public custom metadata types and custom settings regardless of the running user’s permissions, whether the flow runs in user context or system context. Because the Get Records element can retrieve the record, the screen can now use the fields that are available to the flow. Previously, the screen performed a second field access check and couldn’t resolve the fields.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Don’t store sensitive information in public custom metadata types or custom settings that you retrieve in a screen flow.