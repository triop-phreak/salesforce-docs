---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b464b3de2895ae0346bb3c0aa2a2e30de7dc992ecb973effb6964396712e6ebc
title: Choosing the SDK Version
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/choosing-version.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/choosing-version
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e64e9404a204e8b099365514b239367c4e14847f7b0078d0b0b9c1ee1a57a277
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: mule, sdk, create, new, project, getting, started, version
---

# Choosing the SDK Version

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Starting with `mule-java-extension-parent` version 1.11.0, the SDK supports forward compatibility.
The SDK version is now decoupled from the minimum Mule version your module requires, so you can
always use the latest SDK version while controlling runtime compatibility independently.

For new modules, use the latest version of `mule-java-extension-parent`:

```xml
<parent>
  <groupId>org.mule.extensions</groupId>
  <artifactId>mule-java-extension-parent</artifactId>
  <version>1.11.0</version>
</parent>
```

With forward compatibility, you can:

- Compile against the latest SDK APIs

- Control your module’s minimum Mule version through the `min.mule.version` property

- Use new SDK features for users on recent Mule runtime versions while maintaining compatibility
  with earlier Mule runtime versions.

See [SDK Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility) for detailed information on how to configure
and use this feature.

## See Also

- [SDK Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility)

- [Setting Up Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility-setup)

- [Extensions API (Deprecated)](https://docs.mulesoft.com/mule-sdk/latest/extensions-api-deprecated)
