---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc765673d83835db1adc7989372550406c3b0bd962f50ded84b213eb6fb8ec6
title: AuthenticationCapability Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/authenticationcapability/apex-enum-datasource-authenticationcapability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-datasource-authenticationcapability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 391337a800a9dd15a87dc893c3e4d42eb6b1e5e7fe6420de779de6f898f8def8
products:
  - Salesforce Platform
---

# AuthenticationCapability Enum

Specifies the types of authentication that can be used to access the external system.

## Usage

The `DataSource.Provider` class returns `DataSource.AuthenticationCapability` enum values. The returned values determine which authentication settings are available on the external data source definition in Salesforce.

If you set up callouts in your `DataSource.Connection` class, you can specify the callout endpoints as named credentials instead of URLs. If you do so for all callouts, return `ANONYMOUS` as the sole entry in the list of data source authentication capabilities. That way, the external data source definition doesn’t require authentication settings. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to.

## Enum Values

The following are the values of the `DataSource.AuthenticationCapability` enum.

|Value|Description|
|-----|-----------|
|`ANONYMOUS`|No credentials are required to authenticate to the external system.|
|`BASIC`|A username and password can be used to authenticate to the external system.|
|`CERTIFICATE`|A security certificate can be supplied when establishing each connection to the external system.|
|`OAUTH`|OAuth can be used to authenticate to the external system.|

