---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 534e9a8a27f93b556e8c02958e8a6476e81235815b29b548bcf7cf1f12a33998
title: Party Identity Verification Step Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-identity-verification-step-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-identity-verification-step-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4ef416c5b81379e660666eeffe6b2989b014d8cda9af434c47f64a74355530c
products:
  - Industry Solutions
---

# Party Identity Verification Step Result

Output representation of the party identity verification step result.

| Property Name                      | Type                                                                                | Description                                                                            | Filter Group and Version | Available Version |
| ---------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdById`                      | String                                                                              | Name of the third-party that conducted the party identity verification step.           | Small, 61.0              | 61.0              |
| `createdDate`                      | String                                                                              | Date when the record was created.                                                      | Small, 61.0              | 61.0              |
| `customFields`                     | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form product.                                 | Small, 61.0              | 61.0              |
| `id`                               | String                                                                              | Unique identifier of the party identify verification step.                             | Small, 61.0              | 61.0              |
| `identity​Verification​ArtifactId` | String                                                                              | Artifact submitted for the party identity verification step.                           | Small, 61.0              | 61.0              |
| `lastModified​ById`                | String                                                                              | ID of the user who last modified this record.                                          | Small, 61.0              | 61.0              |
| `lastModified​Date`                | String                                                                              | Date and time when a user last modified this record.                                   | Small, 61.0              | 61.0              |
| `name`                             | String                                                                              | Name of the party identity verification step.                                          | Small, 61.0              | 61.0              |
| `ownerId`                          | String                                                                              | ID of the user who owns this record.                                                   | Small, 61.0              | 61.0              |
| `partyIdentity​VerificationId`     | String                                                                              | ID of the party identity verification related to the party identity verification step. | Small, 61.0              | 61.0              |
| `recordTypeId`                     | String                                                                              | ID of the record type assigned to this object.                                         | Small, 61.0              | 61.0              |
| `reportUrl`                        | String                                                                              | URL of the report provided by the third-party identity verification agency.            | Small, 61.0              | 61.0              |
| `status`                           | String                                                                              | Status of the third-party identity verification.                                       | Small, 61.0              | 61.0              |
| `type`                             | String                                                                              | Type of the third-party identity verification.                                         | Small, 61.0              | 61.0              |
| `verification​Decision`            | String                                                                              | Decision taken after the third-party identity verification is completed.               | Small, 61.0              | 61.0              |
