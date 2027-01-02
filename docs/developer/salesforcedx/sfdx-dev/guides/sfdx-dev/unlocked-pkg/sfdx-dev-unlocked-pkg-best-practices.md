---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9141ec4ac066dcc9621130b19ad56790c990dfd73831f1fe3992f883c68965ef
title: Best Practices for Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 446d2335b060b9b428390046c44b2dce1050c0d645da96f20a98b11e16fc229d
products:
  - Salesforce Platform
---

# Best Practices for Unlocked Packages

We suggest that you follow these best practices when working with unlocked packages.

- We recommend that you work with only one Dev Hub, and enable Dev Hub in a production org.
- The Dev Hub org against which you run the `sf package create` command becomes the owner of the package. If the Dev Hub org associated with a package expires or is deleted, its packages no longer work.
- Use care in deciding how to utilize namespaces. For most customers, we recommend working with no namespace or a single namespace to avoid unnecessary complexity in managing components. If you’re test-driving unlocked packages, use a test namespace.

  Use real namespaces only when you’re ready to embark on a development path headed for release in a production org.

  **note:** You can’t install a no-namespace, unlocked package into any org with a namespace (for example, a scratch org with a namespace).

- Include the `--tag` option when you use the `sf package version create` and `sf package version update` commands. This option helps you keep your version control system tags in sync with specific package versions.
- Create user-friendly aliases for packaging IDs, and include those aliases in your Salesforce DX project file and when running CLI packaging commands. See: [Package IDs and Aliases for Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-pkg-ids.md).
