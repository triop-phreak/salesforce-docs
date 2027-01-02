---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ba1c7c2de7cb4ef1c833a712b31ec5a863f4426627788b406e699c77dd0919b
title: Lightning Bundle Configurations Available in the Developer Console
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-devconsole-configs.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-devconsole-configs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80d660d6806b1fd0298fecb30f13df6e239d5909e6db3d1deb0dced01557167e
products:
  - Salesforce Platform
---

# Lightning Bundle Configurations Available in the Developer Console

Configurations make it easier to create a component or application for a specific purpose, like a Lightning page or Experience Builder site page, or a quick action or navigation item in Lightning Experience or Salesforce mobile app. The New Lightning Bundle panel in the Developer Console offers a choice of component configurations when you create an Aura component or application bundle.

Configurations add the interfaces required to support using the component in the desired context. For example, when you choose the **Lightning Tab** configuration, your new component includes `implements="force:appHostable"` in the `<aura:component>` tag.

Using configurations is optional. You can use them in any combination, including all or none.

These Aura component bundle configurations and Lightning application bundle configurations are available in the New Lightning Bundle panel.

**note:** For details of the markup added by each configuration, see the respective documentation for those features.


## Aura Component Bundle: Lightning Tab Configuration

Creates a component for use as a navigation element in Lightning Experience or Salesforce mobile apps.

**Markup:** `implements="force:appHostable"`

## Aura Component Bundle: Lightning Page Configuration

Creates a component for use in Lightning pages or the Lightning App Builder.

**Markup:** `implements="flexipage:availableForAllPageTypes"` and `access="global"`

## Aura Component Bundle: Lightning Record Page Configuration

Creates a component for use on a record home page in Lightning Experience.

**Markup:** `implements="flexipage:availableForRecordHome, force:hasRecordId"` and `access="global"`

## Aura Component Bundle: Experience Builder Site Page Configuration

Creates a component that’s available for drag and drop in the Experience Builder.

**Markup:** `implements="forceCommunity:availableForAllPageTypes"` and `access="global"`

**note:** The Experience Builder Site Page configuration was previously named the Lightning Communities Page configuration.

## Aura Component Bundle: Lightning Quick Action Configuration

Creates a component that can be used with a Lightning quick action.

**Markup:** `implements="force:lightningQuickAction"`

## Lightning Application Bundle: Lightning Out Dependency App Configuration

Creates an empty Lightning Out dependency app.

**Markup:** `extends="ltng:outApp"`

**See Also**

- [Create Aura Components in the Developer Console](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-create-devconsole.md)
- [Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-tab.md)
- [Configure Components for Custom Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-action.md)
- [Configure Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder.md)
- [Configure Components for Lightning Experience Record Pages](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-record-home.md)
- [Configure Components for Experience Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-builder.md)
