---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8ee80ea6edbb455848a27d9ea18b38ae4dcd08a4f372f36afcb4761eb01ff8c
title: Component CSS File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-file.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f1d6773e1e5cc6a04ca941ef7d208ea6d69fe468cb78aa50306eda870158a74
products:
  - Salesforce Platform
---
# Component CSS File

A component can include a CSS file. Use standard CSS syntax to style Lightning web components.

To style a component, create a stylesheet in the component bundle with the same name as the component. If the component name is `myComponent`, the style sheet is `myComponent.css`. The stylesheet is applied automatically.

A component’s CSS file can have a maximum file size of 128 KB (131,072 bytes).

To share CSS style rules among components, create a module that contains only a CSS file and a configuration file. Import the module into the CSS files of Lightning web components.

**See Also**

- [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css.md)
- [Share CSS Style Rules](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-share.md)
