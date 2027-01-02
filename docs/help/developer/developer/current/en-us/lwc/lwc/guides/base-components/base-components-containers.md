---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62dbf9eee9fc2c167ca0e2321b75398bea58e2fee9426458e00610e4e9d5f055
title: Supported App Containers for Base Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-containers.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-containers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29f2bcf97c52332874da32b557ae60e0bc6a6d94ad1288bf5ec65051a84b3a19
products:
  - Salesforce Platform
---
# Supported App Containers for Base Components

Base components are designed and built to be platform-agnostic, which means they can be used across different apps - Lightning Experience, Experience Builder sites, Salesforce mobile app, and even with open-source LWC. However, many base components have dependencies on the Salesforce platform. For example:

- `lightning-record-edit-form`, `lightning-record-form`, and `lightning-record-view-form` work with Salesforce record data only. The same applies to `lightning-input-field` and `lightning-output-field`.
- API modules that implement Lightning Data Service, like `lightning/uiRecordApi` and `lightning/uiGraphQLApi`
- API modules that make calls to Salesforce APIs like `lightning/platformUtilityBarApi` and `lightning/serviceKnowledgeApi`

For supported container information for a base component, refer to the Targets panel for a base component in the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).

Base components can be used on Lightning Web Runtime (LWR) sites. However, only a subset of base components support [server-side rendering](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-portable-best-practices.html).

**See Also**

- [Use Components in Salesforce Targets](https://developer.salesforce.com/docs/platform/lwc/use/use.md)
- [Version Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/create/create-version-components.md)
