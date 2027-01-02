---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c9799910b4ce7a4d8d08d597880d4fa9c60fba180b75f69e177ef03d1d3d8e
title: Party Identity Verification Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-identity-verification-step-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-identity-verification-step-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7071b508835c90fe543b0755d7090365110a94bcafc772e17f4b9fe465fea67
products:
  - Industry Solutions
---

# Party Identity Verification Step Input

Input representation of the details of the party identity verification step.

## Properties

| Name                               | Type                                                                             | Description                                                                 | Required or Optional | Available Version |
| ---------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------- | ----------------- |
| `customFields`                     | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the party identity verification step.              | Optional             | 61.0              |
| `identity​Verification​ArtifactId` | String                                                                           | Artifact submitted for identity verification.                               | Optional             | 61.0              |
| `name`                             | String                                                                           | Name of the party profile verification step record.                         | Required             | 61.0              |
| `recordTypeId`                     | String                                                                           | ID of the record type assigned to this object.                              | Optional             | 61.0              |
| `reportUrl`                        | String                                                                           | URL of the report provided by the third-party identity verification agency. | Optional             | 61.0              |
| `status`                           | String                                                                           | Status of the third-party identity verification.                            | Required             | 61.0              |
| `type`                             | String                                                                           | Type of the third-party identity verification.                              | Required             | 61.0              |
| `verification​Decision`            | String                                                                           | Decision taken after the third-party identity verification is completed.    | Optional             | 61.0              |
