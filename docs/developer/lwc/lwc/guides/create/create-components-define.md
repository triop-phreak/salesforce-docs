---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b42d8bdc0c655be36fa9cb79e42be51f3d86460860ec983d5a8d4fe2161ae57
title: Define a Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-define.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-define.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e8edd020e67a272557ae2ee1c8c9e88b2cd5b8842bc66e9c6f09de64d076235
products:
  - Salesforce Platform
---
# Define a Component

A Lightning web component that renders UI must include:

- [An HTML file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-file.md)
- [A JavaScript file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript.md)
- [A metadata configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-meta-file.md)

An HTML file is not required for an API module component. To ensure that the LWC framework can autowire a component to the correct files, place them in [a component folder](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-folder.md) with the same name as the component's name.

The component can optionally include:

- [A CSS file](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-file.md)
- [An SVG icon](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-svg-icon.md)
- [Additional JavaScript files](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript-share.md)
- [Jest tests](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-tests.md)

**See Also**

- [Lightning Web Components Video Gallery: Anatomy of an LWC](https://developer.salesforce.com/tv/lwc-video-gallery)
