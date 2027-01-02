---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73f06fbc325b6dfd4585dad6f86a4eeba93de393f59d6f34e91ed7add5518672
title: DescribeMetadataResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-describemeta-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-describemeta-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebad9ca6422cf25aed61c94ce563617a5779c26ed58b4021ad894629ff02b168
products:
  - Salesforce Platform
---

# DescribeMetadataResult

Contains information about the organization that is useful for developers working with declarative metadata.

The [describeMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describe.md) call returns a DescribeMetadataResult object.

Each DescribeMetadataResult object has the following properties:

## Fields

### metadataObjects

- **Type**: [DescribeMetadataObject](#describemetadataobject)[]
- **Description**: One or more metadata components and their attributes.

### organizationNamespace

- **Type**: string
- **Description**: The namespace of the organization. Specify only for Developer Edition organizations that can contain a managed package. The managed package has a namespace specified when it is created.

### partialSaveAllowed

- **Type**: boolean
- **Description**: Indicates whether [rollbackOnError](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md#deploy) is allowed (`true`) or not (`false`). This value is always :

  - `false` in production organizations.
  - the opposite of `testRequired`.

### testRequired

- **Type**: boolean
- **Description**: Indicates whether tests are required (`true`) or not (`false`). This value is always the opposite of `partialSaveAllowed`.

## DescribeMetadataObject

This object is returned as part of the DescribeMetadataResult. Each DescribeMetadataObject has the following properties:

### childXmlNames

- **Type**: string[]
- **Description**: List of child sub-components for this component.

### directoryName

- **Type**: string
- **Description**: The name of the directory in the `.zip` file that contains this component.

### inFolder

- **Type**: boolean
- **Description**: Indicates whether the component is in a folder (`true`) or not (`false`). For example, documents, email templates and reports are stored in folders.

### metaFile

- **Type**: boolean
- **Description**: Indicates whether the component requires an accompanying metadata file. For example, documents, classes, and s-controls are components that require an additional metadata file.

### suffix

- **Type**: string
- **Description**: The file suffix for this component.

### xmlName

- **Type**: string
- **Description**: The name of the root element in the metadata file for this component. This name also appears in the `Packages` \> `types` \> `name` field in the manifest file `package.xml`.
