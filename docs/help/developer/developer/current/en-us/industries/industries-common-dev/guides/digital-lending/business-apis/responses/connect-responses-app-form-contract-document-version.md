---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 511c468c6b1cbf682f1c1dadf821a80bcb248d4990e34d25d2026a8e3aa6371e
title: Application Form Contract Document Version Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-app-form-contract-document-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-app-form-contract-document-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f40bbb525a26815106553934448fef3c69135937ee49dabc8a8124555c32ec9f
products:
  - Industry Solutions
---

# Application Form Contract Document Version Response

Output representation of the Application Form Contract Document version.

| Property Name                | Type                                                                                                   | Description                                                                                       | Filter Group and Version | Available Version |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attachments`                | [Application Form Contract Document Record Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-app-form-content-document.md)[] | Details of the list of attachments associated with the contract document version.                 | Big, 61.0                | 61.0              |
| `canCurrent​UserReview`      | Boolean                                                                                                | Indicates whether the current user can review the document (`true`) or not (`false`).             | Small, 61.0              | 61.0              |
| `contractDocument​VersionId` | String                                                                                                 | Contract document version associated with the document.                                           | Small, 61.0              | 61.0              |
| `contractDocuments`          | [Application Form Content Document Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-app-form-content-document.md)[]         | List of document details associated to the contract.                                              | Big, 61.0                | 61.0              |
| `contractId`                 | String                                                                                                 | ID of the contract associated with the contract document version.                                 | Small, 61.0              | 61.0              |
| `isDocument​VersionLocked`   | Boolean                                                                                                | Indicates whether the document is locked (`true`) or not (`false`). The default value is `false`. | Small, 61.0              | 61.0              |
| `name`                       | String                                                                                                 | Name of the contract document version.                                                            | Small, 61.0              | 61.0              |
| `status`                     | String                                                                                                 | Status of the contractdocument version.                                                           | Small, 61.0              | 61.0              |
