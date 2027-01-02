---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973fbeba5877a70889edc373b133fd19bed3439271d7c30b60420466674bbb0c
title: Decision Table Document Decision Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-decision-table-document-decision.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-document-decision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960e945be0c9885de89081fc122d28d20d832f06fd80fa900eeb119c80393310
products:
  - Industry Solutions
---

# Decision Table Document Decision Output

Decision Table output.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

| Attribute Name                       | Type                                                           | Description                                                                                                                                                                                                                   | Filter Group and Version | Available Version |
| ------------------------------------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `defaultMaximum​FileSizeAllowed`     | Integer                                                        | Default maximum file size if `maximumFile​SizeAllowed` is null for a Document Type.                                                                                                                                           | Small, 59.0              | 59.0              |
| `defaultMaximum​FileUploads​Allowed` | Integer                                                        | Default maximum file uploads if `maximumFile​UploadsAllowed` is null for a Document Type.                                                                                                                                     | Small, 59.0              | 59.0              |
| `document​CategoryId`                | String                                                         | ID of the Document Category.                                                                                                                                                                                                  | Small, 59.0              | 59.0              |
| `document​CategoryLabel`             | String                                                         | Master label of the Document Category.                                                                                                                                                                                        | Small, 59.0              | 59.0              |
| `documentTypes`                      | [Document Types Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-document-types.md)[] | List of document types and their properties.                                                                                                                                                                                  | Big, 59.0                | 59.0              |
| `helpText`                           | String                                                         | Help text for files in this Document Category.                                                                                                                                                                                | Small, 59.0              | 59.0              |
| `isRequired`                         | Boolean                                                        | Indicates whether uploading a file in this Document Category is required. <br>If `isRequired` isn't set, the `isUploadRequired` value is used. If neither `isRequired` nor `isUploadRequired` is set, the default is `false`. | Small, 59.0              | 59.0              |
