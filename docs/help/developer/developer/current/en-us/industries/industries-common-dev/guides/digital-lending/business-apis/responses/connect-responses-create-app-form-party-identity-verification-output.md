---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 807a305b61f3e13954ff5348060c747f3cc6695391607325da63c74266bbed50
title: Create Application Form Party Identity Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-create-app-form-party-identity-verification-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-app-form-party-identity-verification-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aef135449b85904fa27fa44807aedf77aff6dba872c4062e7c36243fb2ab164
products:
  - Industry Solutions
---

# Create Application Form Party Identity Verification

Output representation of the request to create the application form party identity verification.

| Property Name                     | Type     | Description                                                                                                       | Filter Group and Version | Available Version |
| --------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `partyIdentity​VerificationId`    | String   | ID of the party identity verification to provide details about the identity verification checks done for a party. | Small, 61.0              | 61.0              |
| `partyIdentity​Verification​Step` | String[] | ID of the party identity verification step to provide details about the identity verification done for a party.   | Small, 61.0              | 61.0              |
