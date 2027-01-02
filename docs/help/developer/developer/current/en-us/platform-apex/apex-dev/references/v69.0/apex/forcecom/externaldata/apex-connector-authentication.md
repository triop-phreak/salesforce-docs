---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f311ae4e6b064fc82886b70a7510693291c2fe7b11ae4555bf43aa15a72cea67
title: Authentication for Salesforce Connect Custom Adapters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e41ce1daa40cdc715d4700f68bc8c487df8bdededb9976ff1a7cfe7c03e2fe25
products:
  - Salesforce Platform
---

# Authentication for Salesforce Connect Custom Adapters

Your `DataSource.Provider` class declares what types of credentials can be used to authenticate to the external system.

If your extension of the [`DataSource.Provider`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_Provider.htm) class returns [`DataSource.AuthenticationCapability`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_DataSource_AuthenticationCapability.htm) values that indicate support for authentication, the [`DataSource.Connection`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_Connection.htm) class is instantiated with a [`DataSource.ConnectionParams`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_ConnectionParams.htm) instance in the constructor.

The authentication credentials in the `DataSource.ConnectionParams` instance depend on the `Identity Type` field of the external data source definition in Salesforce.

- If `Identity Type` is set to `Named Principal`, the credentials come from the external data source definition.
- If `Identity Type` is set to `Per User`:

  - For queries and searches, the credentials are specific to the current user who invokes the query or search. The credentials come from the user’s authentication settings for the external system.
  - For administrative connections, such as syncing the external system’s schema, the credentials come from the external data source definition.

- **[OAuth for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-oauth.md)**


    If you use OAuth 2.0 to access external data, learn how to avoid access interruptions caused by expired access tokens.

**See Also**

- [OAuth for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-oauth.md)
