---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31d5301b6dd30f40f27b6a85ebc987dc8e8cfb2fd2c55b2720af436e4648e071
title: Template Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ce8312d13d560035afc3409f2a5e72545614a85eb32b20f10aa3582513f6103
products:
  - Salesforce Platform
---
# Template Expressions

Add sophisticated presentation logic to your LWC template files, and remove extra code from your component implementation. Beginning in Spring ’26, a component that renders a user interface can use complex JavaScript expressions directly in its HTML template file. Use complex template expressions anywhere you use basic properties.

One superpower of Lightning Web Components is its templating system, which uses the virtual DOM to render components intelligently and efficiently. Complex template expressions extends this capability to include a comprehensive subset of JavaScript expressions, enabling more dynamic and expressive templates while maintaining LWC’s performance characteristics and security model.

Complex template expressions can be used wherever basic properties are supported. Set the `apiVersion` of your component to 66.0 or later to enable complex template expressions for that component.
