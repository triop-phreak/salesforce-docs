---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1d3230288af8c19e05cbdb5d3154365d21102b612a3ae7e0c582633706635365
title: ConnectApi.CreateSocialNamedCredential
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_create_social_named_credential_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_create_social_named_credential_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57dd178e70b9b313eff6571629d142414e651ebe4745f309895548eb13939052
description: Result of a creating a named credential for a social external channel.
---
# ConnectApi.CreateSocialNamedCredential

Result of a creating a named credential for a social external channel.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| authUrl | String | Authentication URL. | 64.0 |
| externalCredentialDeveloperName | String | Developer name of the external credential. | 64.0 |
| namedCredentialDeveloperName | String | Developer name of the named credential. | 64.0 |
| status | [ConnectApi.SocialStatusRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_status_response.htm "Status response for Webstore Meta Config entity creation.") | Status response specifiying whether the Webstore Meta Config entity was successfully created. | 64.0 |