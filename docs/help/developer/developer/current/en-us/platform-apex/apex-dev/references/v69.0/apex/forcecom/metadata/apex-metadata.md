---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d52f9d17b306dd78bb5b032f1a71093f67dcabb28afb6d5b8ceef62bfb2dcc5c
title: Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/metadata/apex-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8ab97b06ce6b38eb8a17556dd3c99a2d1d0db7d13405a05aac7bd613553e72e
products:
  - Salesforce Platform
---

# Metadata

Salesforce uses metadata types and components to represent org configuration and customization. Metadata is used for org settings that admins control, or configuration information applied by installed apps and packages.

Use the classes in the `Metadata` namespace to access metadata from within Apex code for tasks that include:

- Customizing app installs or upgrades—During or after an install (or upgrade), your app can create or update metadata to let users configure your app.
- Customizing apps after installation—After your app is installed, you can use metadata in Apex to let admins configure your app using the UI that your app provides rather than having admins manually use the standard Salesforce setup UI.
- Securely accessing protected metadata—Update metadata that your app uses internally without exposing these types and components to your users.
- Creating custom configuration tools—Use metadata in Apex to provide custom tools for admins to customize apps and packages.

Metadata access in Apex is available for Apex classes using API version 40.0 and later.

For more information on metadata types and components, see the _[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)_ and [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm).

- **[Retrieving and Deploying Metadata](https://developer.salesforce.com/docs/platform/apex-dev/references/metadata/apex-metadata-retrieve-deploy.md)**


    Retrieve and deploy metadata by using the `Metadata.Operations` class.

- **[Supported Metadata Types](https://developer.salesforce.com/docs/platform/apex-dev/references/metadata/apex-metadata-supported-types.md)**


    Apex supports a subset of metadata types and components.

- **[Security Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/metadata/apex-metadata-security.md)**


    Be aware of security considerations when using Apex to access metadata.

- **[Testing Metadata Deployments](https://developer.salesforce.com/docs/platform/apex-dev/references/metadata/apex-metadata-testing.md)**


    Apex code that accesses metadata must be properly tested.

**See Also**

- [_Apex Reference Guide_: Metadata Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Metadata.htm)
