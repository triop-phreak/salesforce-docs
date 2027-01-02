---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e89eb7f68a19beb80e59318c06a514857e3f961486b693cd2b35c725462b76dd
title: RetrieveResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-retrieveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03bc95c36f4b10d9936a5a0c1817e96b500a666e54c9c809f44c248ce551b75d
products:
  - Salesforce Platform
---

# RetrieveResult

The `retrieve()` call returns an array of RetrieveResult objects.

## Fields

A RetrieveResult object has these fields.

### done

- **Type**: boolean
- **Description**: Required. Indicates whether the retrieve() call is completed (`true`) or not (`false`). This field is available in API version 31.0 and later.

### errorMessage

- **Type**: string
- **Description**: If an error occurs during the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call, this field contains a descriptive message about this error. This field is available in API version 31.0 and later.

### errorStatusCode

- **Type**: StatusCode
- **Description**: If an error occurs during the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call, this field contains the status code for this error. This field is available in API version 31.0 and later.

  For a description of each StatusCode value, see [StatusCode](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#statuscode_topic) in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).

### fileProperties

- **Type**: [FileProperties](#fileproperties)[]
- **Description**: Contains information about the properties of each component in the `.zip` file, and the manifest file `package.xml`. One object per component is returned.

### id

- **Type**: ID
- **Description**: ID of the component being retrieved.

### messages

- **Type**: [RetrieveMessage](#retrievemessage)[]
- **Description**: Contains information about the success or failure of the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call.

### status

- **Type**: RetrieveStatus ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: The status of the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call.

  This field is available in API version 31.0 and later.

- **Possible values**:

  - `Pending`
  - `InProgress`
  - `Succeeded`
  - `Failed`

### success

- **Type**: boolean
- **Description**: Indicates whether the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call was successful (`true`) or not (`false`). This field is available in API version 31.0 and later.

### zipFile

- **Type**: base64Binary
- **Description**: The zip file returned by the retrieve request. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client.

## FileProperties

This component contains information about the properties of each component in the `.zip` file, and the manifest file `package.xml`. One object per component is returned. This component doesn’t contain information about any associated metadata files in the `.zip` file, only the component files and manifest file. FileProperties contains the following properties:

### createdById

- **Type**: string
- **Description**: Required. ID of the user who created the file.

### createdByName

- **Type**: string
- **Description**: Required. Name of the user who created the file.

### createdDate

- **Type**: dateTime
- **Description**: Required. Date and time when the file was created.

### fileName

- **Type**: string
- **Description**: Required. Name of the file.

### fullName

- **Type**: string
- **Description**: Required. The file developer name used as a unique identifier for API access. The value is based on the `fileName`but the characters allowed are more restrictive. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### id

- **Type**: string
- **Description**: Required. ID of the file.

### lastModifiedById

- **Type**: string
- **Description**: Required. ID of the user who last modified the file.

### lastModifiedByName

- **Type**: string
- **Description**: Required. Name of the user who last modified the file.

### lastModifiedDate

- **Type**: dateTime
- **Description**: Required. Date and time that the file was last modified.

### manageableState

- **Type**: ManageableState (enumeration of type string)
- **Description**: Indicates the manageable state of the specified component if it’s contained in a package:

  - `beta`
  - `deleted`
  - `deprecated`
  - `deprecatedEditable`
  - `installed`
  - `installedEditable`
  - `released`
  - `unmanaged`

### namespacePrefix

- **Type**: string
- **Description**: If any, the namespace prefix of the component.

### type

- **Type**: string
- **Description**: Required. The metadata type, such as `CustomObject`, `CustomField`, or `ApexClass`.

## RetrieveMessage

[RetrieveResult](#retrieveresult) returns this object, which contains information about the success or failure of the [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call. One object per problem is returned:

### fileName

- **Type**: string
- **Description**: The name of the file in the retrieved `.zip` file where a problem occurred.

### problem

- **Type**: string
- **Description**: A description of the problem that occurred.
