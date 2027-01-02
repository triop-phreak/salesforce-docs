---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f0a5682a6cff25960d03777d197afdf29ce3544b6d54829dea9dd3b9e759c78
title: RetrieveRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/file-based-calls/meta-retrieve-request.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f72202989cbe9e9115124201de350955e64805499de3942ccc13d3e72c934870
products:
  - Salesforce Platform
---

# `RetrieveRequest`

The `RetrieveRequest` parameter specified on a `retrieve()` call encapsulates options for determining which packages or files are retrieved.

## Fields

The `RetrieveRequest` object consists of the following properties:

### apiVersion

- **Type**: double
- **Description**: Required. The API version for the retrieve request. The API version determines the fields retrieved for each metadata type. For example, an icon`field was added to the CustomTab` for API version 14.0. If you retrieve components for version 13.0 or earlier, the components don't include the icon field. In API version 31.0 and later, the API version that’s specified in `package.xml` is used for the `retrieve()` call and overrides the version in the `apiVersion` field. If the version isn't specified in `package.xml`, the version in this field is used.

### packageNames

- **Type**: string[]
- **Description**: A list of package names to be retrieved. If you're retrieving only unpackaged components, don't specify a name here. You can retrieve packaged and unpackaged components in the same retrieve. This field is for reference only, don't use it to retrieve packaged metadata for development.

### rootTypesWithDependencies

- **Type**: string[]
- **Description**: A list of component types to retrieve dependencies for. Currently, the only allowed value for this parameter is `Bot`.

  Use this parameter if any requested metadata components are of type `Bot`.

  Make up to 25 retrieve requests using this parameter per day. A single retrieve request using this parameter can request dependencies for up to 100 components.

  This field is available in API version 64.0 and later.

### singlePackage

- **Type**: boolean
- **Description**: Specifies whether only a single package is being retrieved (`true`) or not (`false)`. If `false`, then more than one package is being retrieved.

### specificFiles

- **Type**: string[]
- **Description**: A list of file names to be retrieved. If a value is specified for this property, `packageNames` must be set to `null` and `singlePackage` must be set to `true`.

### unpackaged

- **Type**: [Package](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_package.htm)
- **Description**: A list of components to retrieve that aren't in a package.
