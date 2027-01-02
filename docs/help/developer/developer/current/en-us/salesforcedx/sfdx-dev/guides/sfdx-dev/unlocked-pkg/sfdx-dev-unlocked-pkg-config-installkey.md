---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9eb6180b8596ff2fb50e018b4925af3812dc667a2fb4d155d2b7e8e6a4cbd96
title: Package Installation Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-config-installkey.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-config-installkey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7222dd39e696991dc488fdb39d8abc2c909af02e879e1bbc9c45c5097b74e10
products:
  - Salesforce Platform
---

# Package Installation Key

To ensure the security of the metadata in your package, you must specify an installation key when creating a package version. Package creators provide the key to authorized subscribers so they can install the package. Package installers provide the key during installation, whether installing the package from the CLI or from a browser. An installation key is the first step during installation. The key ensures that no package information, such as the name or components, is disclosed until the correct installation key is supplied.

To set the installation key, add the `--installation-key` parameter to the command when you create the package version. This command creates a package and protects it with the installation key.

```nolang
sf package version create --package "Expense Manager" --installation-key "JSB7s8vXU93fI"
```

Supply the installation key when you install the package version in the target org.

```nolang
sf package install --package "Expense Manager" --installation-key "JSB7s8vXU93fI”
```

## Change the Installation Key for an Existing Package Version

You can change the installation key for an existing package version with the `sf package version update` command.

```nolang
sf package version update --package "Expense Manager@1.2.0-4" --installation-key “HIF83kS8kS7C”
```

## Create a Package Version Without an Installation Key

If you don’t require security measures to protect your package metadata, you can create a package version without an installation key.

```nolang
sf package version create --package "Expense Manager" --directory common \
--tag 'Release 1.0.0' --installation-key-bypass
```

## Check Whether a Package Version Requires an Installation Key

To determine whether a package version requires an installation key, use either the `sf package version list` or `sf package version report` CLI command.
