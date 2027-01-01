---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55dd06c7949b6577fcb9170bd6c270f124333a33beafba2a3e97b485014b34d9
title: Use JWT-based Access Tokens with SOAP API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_soap_jwt.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_jwt.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87504a308cd35d5425fbe6c3a886b796841a61abda014f549487b4767b0b0886
description: SOAP API now supports JWT-based access tokens from Salesforce OAuth flows. This feature provides parity with REST API authentication mechanisms and enables secure token sharing with external services.
products:
  - Cross Cloud
release: "262"
---
# Use JWT-based Access Tokens with SOAP API

SOAP API now supports JWT-based access tokens from Salesforce OAuth flows. This feature provides parity with REST API authentication mechanisms and enables secure token sharing with external services.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**How:** Configure your connected app or external client app to issue JWT-based access tokens instead of opaque access tokens. Include the JWT-based access token in the `sessionId` element of the SOAP API request header.

#### See Also

- [_SOAP API Developer Guide_: Security and the API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm)