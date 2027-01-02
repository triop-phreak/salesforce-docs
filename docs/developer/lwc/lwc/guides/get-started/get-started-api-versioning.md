---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3224e36c2d4c444d71dcbef18a254aacbf40986ff2db2aece351e63912a4f65c
title: API Versioning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-api-versioning.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-api-versioning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7b2af733ee7a87c6feda29a856ed7d6aa3ce2a652721ada69a3256c88b3815
products:
  - Salesforce Platform
---
# API Versioning

| AVAILABLE API VERSIONS               |
| ------------------------------------ |
| Available in LWC API v59.0 and later |

Beginning in Winter '24, LWC supports versioning for custom components. Beginning in Spring ’25, versioning is **required** for all custom components.

Components that were previously saved without setting an API version continue to run as before. However, the next time you modify the component, you'll need to set the API version, too. Attempting to save an unversioned component to Salesforce results in an error.

When a component specifies a version, the component then depends on that specific version of a Salesforce release. Every HTML, CSS, and JS file of a component corresponds to one API version. The API version tells the LWC framework to behave as it did for the Salesforce release corresponding to the specified API version for that component. This ensures a stable execution environment for your components.

**See Also**

- [Version Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/create/create-version-components.md)
