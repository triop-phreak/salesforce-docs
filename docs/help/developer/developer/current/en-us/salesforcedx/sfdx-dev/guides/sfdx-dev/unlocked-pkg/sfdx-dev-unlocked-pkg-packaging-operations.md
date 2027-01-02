---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa546842e6dafa93bf4cee7aa7e4202dd864e9c4353d5eba851ce265e183c1ab
title: Frequently Used Unlocked Packaging Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-packaging-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-packaging-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 904e45b699072d89718f08e163e07367a4be86ae8f165c6975912da6d2beb2db
products:
  - Salesforce Platform
---

# Frequently Used Unlocked Packaging Operations

For a complete list of Salesforce CLI packaging commands, see: [Salesforce Command Line Reference Guide](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html).

| Salesforce CLI command       | What it Does                                                                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `sf package create`          | Creates a package. When you create a package, you specify its package type and name, among other things.                     |
| `sf package version create`  | Creates a package version.                                                                                                   |
| `sf package install`         | Installs a package version in a scratch, sandbox, or production org.                                                         |
| `sf package uninstall`       | Removes a package that has been installed in an org. This process deletes the metadata and data associated with the package. |
| `sf package version promote` | Changes the state of the package version from beta to the managed-released state.                                            |
| `sf org create scratch`      | Creates a scratch org.                                                                                                       |
| `sf org open`                | Opens an org in the browser.                                                                                                 |
