---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f6eeb65a3fd8d022cd2fbdcbd1055cdce4d168d83c0e5cc4832e6509076943f
title: Migrate JavaScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-javascript.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-javascript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f00295db69acbecfb579e11bb46e92f9344f0a35a176f67c339143519999faa5
products:
  - Salesforce Platform
---
# Migrate JavaScript

Move JavaScript code from your client-side controller, helper, and renderer to the single JavaScript file in a Lightning web component.

A client-side controller in an Aura component is a JavaScript object in object-literal notation containing a map of name-value pairs. A JavaScript file in Lightning web components is an ES6 module so you're using standard JavaScript rather than the proprietary format used in Aura components.

This is not a line-by-line conversion, and it's a good opportunity to revisit your component's design.

To share JavaScript code between Lightning web components and Aura components, put the code in an ES6 module. For more information, see [Share JavaScript Code Between LWC and Aura](https://developer.salesforce.com/docs/platform/lwc/interop/interop-share-javascript.md).

**See Also**

- [Component JavaScript File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md)
- [Trailhead: Modern JavaScript Development: Learn about JavaScript ES6 features and what you can do with them](https://trailhead.salesforce.com/en/content/learn/modules/modern-javascript-development?trail_id=learn-to-work-with-javascript)
