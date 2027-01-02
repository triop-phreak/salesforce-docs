---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb24ccdb5e09b660738cbd71da17585c970c2af9715aa925ed1ca0bc02d1e285
title: Packaging ConnectApi Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/apex-connect-api-packaging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connect-api-packaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a295c83c4c45c7b82fcaaf85230a3d1941c78a623f00a3c9af581ed157cc905
products:
  - Salesforce Platform
---

# Packaging `ConnectApi` Classes

If you include `ConnectApi` classes in a package, be aware of Chatter dependencies.

If a `ConnectApi` class has a dependency on Chatter, the code can be compiled and installed in orgs that don’t have Chatter enabled. However, if Chatter isn’t enabled, the code throws an error at run time.



```nolang
System.NoAccessException: Insufficient Privileges: This feature is not currently enabled for this user.
```

In its reference documentation, every `ConnectApi` method indicates whether or not it supports Chatter.

**See Also**

- [Develop and Distribute Apex for Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-chapter.md)
