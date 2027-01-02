---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d41468c8f2d86201fb3e7e5d0610ae5050da162c5955debaaf6df5ffe04271
title: Base Components Minimum API Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-min-version.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-min-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5936d82d99596bbc0f8b0382b0d61d745d6a0dcd6ec436d99e8ecc311617f03
products:
  - Salesforce Platform
---
# Base Components Minimum API Version

Base components are not currently versioned. Changing your custom component’s API version in the `.js-meta.xml` configuration file to an earlier version does not impact the behavior of a base component you're using. So if you're using a base component in a custom component that's set to API version 60.0, its behavior does not change if you set your component to 59.0 or 61.0. The latest behavior is observed across all versions.

However, changing your component's API version tells the framework to behave as it did for that particular release.

Consider these guidelines when working with base components.

- When you use a base component in a custom component, you can specify an API version 45.0 and later for your custom component in the `.js-meta.xml` file. This API version you specify is the version of the framework that your custom component uses.
- As of Winter '24, custom components with API versions of 58.0 and earlier correspond to 58.0 (Summer '23). If you set the API version to a value lower than 58.0, LWC uses version 58.0 by default.

**tip:** We recommend that you update the API version of your components to take advantage of the latest features and bug fixes.

**See Also**

- [Version Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/create/create-version-components.md)
