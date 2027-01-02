---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9cbaa4867c3cb8f68446df0df143ed5e402d646f19088e205d1c4510780c1e6
title: Migrate Deprecated Metadata from Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-migrate-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-migrate-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ce6a881ff0457ef27c7cf2e8d0803135434ef31ac025a83ada9218cc3a00c9f
products:
  - Salesforce Platform
---

# Migrate Deprecated Metadata from Unlocked Packages

You can deprecate metadata in an unlocked package, move that metadata to a new package, and then install the new package in your production org.

As you create more unlocked packages, you can refactor your package and move metadata from one unlocked package to another unlocked package if necessary.

To move production metadata from package A to package B, follow these steps.

1.  Identify the metadata to be moved from package A to package B.

2.  Remove the metadata from package A, create a version, and release the package.

3.  Add the metadata to package B, create a version, and release the package.

4.  In your production org, upgrade package A.

5.  In your production org, install package B.

Your metadata is now a part of package B in your production org.
