---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea5d8e601adbf743d27b429f0afe1c33d8b7cdeb29a38817944fb5dca34c513
title: ConnectApi.CreateSocialNamedCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-create-social-named-credential-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-social-named-credential-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba751535bf511e3da1a6300b63115c6b3104489462c87ad7439d483efee789c
products:
  - Salesforce Platform
---

# ConnectApi.CreateSocialNamedCredential

Result of a creating a named credential for a social external channel.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authUrl`|String|Authentication URL.|64.0|
|`externalCredentialDeveloperName`|String|Developer name of the external credential.|64.0|
|`namedCredentialDeveloperName`|String|Developer name of the named credential.|64.0|
|`status`|[`ConnectApi.SocialStatusRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-response.md)|Status response specifiying whether the Webstore Meta Config entity was successfully created.|64.0|

