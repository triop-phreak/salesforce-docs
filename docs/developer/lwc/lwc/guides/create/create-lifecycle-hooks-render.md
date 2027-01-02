---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b627c1b7e34faf31d18010238ad72ae135cdcc978c5b86c5a59b367dbcccc69
title: Conditionally Render a Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-lifecycle-hooks-render.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-render.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6b8a8f18d98332eeaf8ca2b356fd83c687729c1301949a7c0878e8b2c9f7d86
products:
  - Salesforce Platform
---
# Conditionally Render a Template

Call the `render()` method to update the UI. You can call it before or after `connectedCallback()`.

It’s rare to define `render()` in a component. The main use case is to conditionally render a template. Define business logic to decide which template (HTML file) to use. The method must return a valid HTML template.

For example, imagine that you have a component that can be rendered in two different ways but you don’t want to mix the HTML in one file. Create multiple HTML files in the component bundle. Import them both and add a condition in the `render()` method to return the correct template depending on the component’s state.

For a code sample, see [Render Multiple Templates](https://developer.salesforce.com/docs/platform/lwc/create/create-render.md).

**note:** The `render()` method is not technically a lifecycle hook. It is a protected method on the `LightningElement` class. A hook usually tells you that something happened, and it may or may not exist on the prototype chain. The `render()` method must exist on the prototype chain.
