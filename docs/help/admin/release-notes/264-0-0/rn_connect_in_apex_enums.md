---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72cef7e72906ccf07dc8a4318a1e402d43d469d6cd1bc7c77ece44f32211798
title: Changed Connect in Apex Enums
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_connect_in_apex_enums.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_enums.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a02d8a06c55e39441f59ab143799fde3074a98865f08601516932d47172b9cf
description: These enums have changes.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Enums

These enums have changes.

For information about these enums, see ConnectApi Enums in the Apex Reference Guide.

`ConnectApi.​CredentialAuthentication​Status`

This enum has these new values.

- `Authenticated`—Credential is authenticated.
- `NoAccess`—Credential doesn’t have access.
- `Unauthenticated`—Credential isn’t authenticated.

`ConnectApi.​​ExternalAuthIdentity​ProviderParamType`

This enum has these new values.

- `ClientCertificate`
- `SfHttpRequestExtensionName`

`ConnectApi.​IdentityProviderClientAuth`

This enum has this new value.

- `Custom`

`ConnectApi.ManagedContentChannelType`

This enum has this new value.

- `WebApp`—Channel served by a web app.

`ConnectApi.​NamedCredential​ParameterType`

This enum has these new values.

- `ManagedByComponent`
- `ManagedByFeature`
- `ManagedByNamespace`