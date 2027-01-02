---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6838f4491158c75cac6bd9a7036e72444dabe9af27099348681461aff9db6e8
title: Application Form Contract Document Record Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-app-form-content-document.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-app-form-content-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 348aa75af81a10cabd062b0784335c29e6a5146f947d429f37db9b87a70e4656
products:
  - Industry Solutions
---

# Application Form Contract Document Record Response

Output representation of the Application Form Contract Document record.

| Property Name                | Type    | Description                                                                                                                                                                   | Filter Group and Version | Available Version |
| ---------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `content​DocumentId`         | String  | Record ID of the content document.                                                                                                                                            | Small, 61.0              | 61.0              |
| `contentDocument​LinkId`     | String  | Record ID of the content document link.                                                                                                                                       | Small, 61.0              | 61.0              |
| `contractDocument​VersionId` | String  | Record ID of the linked contract document version object.                                                                                                                     | Small, 61.0              | 61.0              |
| `createdDate`                | String  | Created date of the content document.                                                                                                                                         | Small, 61.0              | 61.0              |
| `fileExtension`              | String  | File extension of the content document.                                                                                                                                       | Small, 61.0              | 61.0              |
| `isShared​Externally`        | Boolean | Indicates whether the document is available for external user access (`true`) or restricted to internal users only (`false`). If `true`, file can be viewed by all the users. | Small, 61.0              | 61.0              |
| `lastModified​Date`          | String  | Last modified date of the content document.                                                                                                                                   | Small, 61.0              | 61.0              |
| `title`                      | String  | Title of the content document.                                                                                                                                                | Small, 61.0              | 61.0              |
