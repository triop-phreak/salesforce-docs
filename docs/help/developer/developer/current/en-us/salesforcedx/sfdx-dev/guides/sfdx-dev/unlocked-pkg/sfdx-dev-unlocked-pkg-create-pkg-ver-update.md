---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abdc8aa2fa6a80c11d87c0d864da60ca06a8aaf4bf1d616f8a8689c0816b2a17
title: Update an Unlocked Package Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-create-pkg-ver-update.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-ver-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752f47ea538af4655cc99cb695760d400ce549acbc012bea7124237bb12dc76b
products:
  - Salesforce Platform
---

# Update an Unlocked Package Version

You can update most properties of a package version from the command line. For example, you can change the package version name or description. One important exception is that you can’t change the release status.

If the most recent package version has been released, increment either the major, minor, or patch version number for the next package version you create.

Package version numbers use the format major.minor.patch.build. For example, if you released package 1.0.0.2, you could use 1.1.0.0, 2.0.0.0, or 1.0.1.0 for the next package version.

Example:

```nolang
sf package version update --package "Your Package Alias"
```
