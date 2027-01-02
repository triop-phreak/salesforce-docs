---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 849df3d23926470283ab6cd02013ee66c9114b629a24d8b4d001ae1248b8f3cb
title: Context Attribute Hydration Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-attr-hydration-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attr-hydration-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13a3e716ca23d7a627e5753ab7b6c232ec4bb5aaf74a4cb9ce9e0affb6e8f2bc
products:
  - Industry Solutions
---

# Context Attribute Hydration Details Input

Input representation of context attribute hydration detail.

## Properties

| Name                           | Type                                        | Description                                                                       | Required or Optional | Available Version |
| ------------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `childDetails`                 | Context Attribute Hydration Details Input[] | Child of hydration details.                                                       | Required             | 59.0              |
| `contextAttrHydrationDetailId` | String                                      | ID of the hydration detail record. This field is required for the update request. | Optional             | 59.0              |
| `parentAttributeMappingId`     | String                                      | ID of the parent context attribute mapping record.                                | Required             | 59.0              |
| `parentDetailId`               | String                                      | ID of the parent context attribute hydration detail record.                       | Required             | 59.0              |
| `queryAttribute`               | String                                      | Query attribute.                                                                  | Optional             | 59.0              |
| `sObjectDomain`                | String                                      | SObject domain.                                                                   | Optional             | 59.0              |
