---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf000719d84878f8bdc5787fa3cfd5fc3bd5f37665f2a9080129e8fddcdad262
title: REST Resources for Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-rest-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-rest-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f26e5a0b031dc18917dc9746b9244a4b196ad0959090b8bbb3a2c07b24dc4ffe
products:
  - Salesforce Platform
---

# REST Resources for Metadata

Use the REST resource `deployRequest` to move metadata (XML files) between a Salesforce organization and a local file system.

Data in XML files is formatted using the English (United States) locale. This approach ensures that fields that depend on locale, such as date fields, are interpreted consistently during data migrations between organizations using different languages. Organizations can support multiple languages for presentation to their users.

Metadata deployment is used primarily for the following development scenarios.

- Development of a custom application (or customization) in a sandbox organization. After development and testing are completed, the application or customization is then deployed into a production organization using Metadata API.
- Team development of an application in a Developer Edition organization. After development and testing are completed, you can then distribute the application via Lightning Platform AppExchange.

**Working with the Zip File**

The `deployRequest` resource is used to deploy a .zip file. Within the .zip file is a project manifest `(package.xml)` that lists what to retrieve or deploy, and one or more XML components that are organized into folders.

A component is an instance of a metadata type. For example, `CustomObject` is a metadata type for custom objects, and the `MyCustomObject__c` component is an instance of a custom object.

The files that are deployed in a `.zip` file can be unpackaged components that reside in your organization (such as _standard objects_). The files can also be packaged components that reside within named packages.

**note:** You can deploy up to 10,000 files at once. (In API version 43.0 and later, AppExchange packages can contain up to 12,500 files.) The .zip file size limit that applies to SOAP calls doesn’t apply to the `deployRequest` REST resource. However, the 400-MB limit for components that are uncompressed into an unzipped folder after upload applies to both SOAP and REST deployments.

Every .zip file contains a project manifest, a file that’s named `package.xml`, and a set of directories that contain the components. The manifest file defines the components that you’re trying to retrieve or deploy and the API version used for the deployment or retrieval.

The following is a sample `package.xml` file.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyCustomObject__c</members>
        <name>CustomObject</name>
    </types>
    <types>
        <members>*</members>
        <name>CustomTab</name>
    </types>
    <types>
        <members>Standard</members>
        <name>Profile</name>
    </types>
    <version>68.0</version>
</Package>
```

The following elements can be defined in `package.xml`.

- `<fullName>` contains the name of the server-side package. If no `<fullName>` exists, it’s a client-side `unpackaged` package.
- `<types>` contains the name of the metadata type (for example, `CustomObject`) and the named members (for example, `myCustomObject__c`) to be deployed. You can add multiple `<types>` elements in a manifest file.
- `<members>` contains the `fullName` of the component, such as `MyCustomObject__c`. For many metadata types, you can replace the value in `members` with the wildcard character `*` (asterisk) instead of listing each member separately. For a list of metadata types that allow the wildcard character, see the “Allows Wildcard (\*)?” column in [Metadata Types](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-types-list.html).

  **note:** You specify Security in the `<members>` element and Settings in the name element when retrieving the SecuritySettings component type.

- `<name>` contains the metadata type, for example `CustomObject` or `Profile`. There’s one name defined for each metadata type in the directory. Any metadata type that extends [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) is a valid value. The name that’s entered must match a metadata type that’s defined in the Metadata API WSDL. See [Metadata Types](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-types-list.html) for a list.
- `<version>` is the API version number that’s used when the .zip file is deployed or retrieved. Currently the valid value is `68.0`.

For more sample `package.xml` manifest files that show you how to work with different subsets of metadata, see [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/platform/api-metadata/guide/manifest-samples.md).

To delete components, see [Deleting Components from an Organization](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy-deleting-files.html).
