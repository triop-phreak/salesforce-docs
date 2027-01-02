---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fda40d183ed52642c65cea14eff738c47597f099ebb499f85de5f456e7a5ebac
title: Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-quick-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e221b2963642774cb883eab55a56dfeb31f08b6c998c7eddcf942abd88c25a43
products:
  - Salesforce Platform
---
# Quick Actions

Quick actions let users perform a predefined task with a single click. Create quick actions to streamline and simplify processes like creating a record, logging a call, updating a field, and more.

You can configure a Lightning web component to run a quick action. This lets you execute custom logic on a Lighting record page while maintaining your UI styles. For guidance on how to use a custom Lightning web component as a quick action, see [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-quick-actions.md).

**note:** LWC quick actions are available only on record pages in Lightning Experience. They’re not supported in Aura Experience Builder sites or on the Salesforce mobile app. The Field Service org supports Lightning web component actions on additional objects. These actions appear only in the Field Service mobile app and not in Lightning Experience on mobile or desktop.

There are two types of quick actions for Lightning web components:

**Screen Quick Actions**

A screen quick action displays a component in a modal window. For example, you can use a screen quick action to open a custom Lightning web component with a form that lets users create or update specific fields on a record.

See [Create Screen Quick Actions](https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-screen.md) for more information.

**Headless Quick Actions**

A headless quick action executes custom code that you provide in an `@api invoke()` method. This type of quick action lets you execute Lightning web component code that navigates to another page or dispatches an event.

See [Create Headless Quick Actions](https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-headless.md) for more information.
