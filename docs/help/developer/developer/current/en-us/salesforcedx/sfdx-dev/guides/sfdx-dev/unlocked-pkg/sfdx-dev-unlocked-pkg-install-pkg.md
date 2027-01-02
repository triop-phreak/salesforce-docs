---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c7b55405925e82d83675b656fb2c9147b21a56907b3efa5ba8f2a1a8dc7a5f5
title: Install an Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-install-pkg.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2a16c1908cecd1d33aa5e9bd4838a804b30517a1bf0a0dcd130d5b0cfddee58
products:
  - Salesforce Platform
---

# Install an Unlocked Package

Install unlocked packages using the CLI or the browser. You can install package versions in a scratch org, sandbox org, DE org, or production org.

- **[Install Packages with the CLI](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg-cli.md)**


    If you’re working with the Salesforce CLI, you can use the `sf package install` command to install packages in a scratch org or target subscriber org.

- **[Install Unlocked Packages from a URL](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg-ui.md)**


    Install unlocked packages from the CLI or from a browser, similar to how you install managed packages.

- **[Upgrade a Version of an Unlocked Package](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg-upgrade.md)**


    A package upgrade occurs when you install a new package version into an org that has a previous version of that package installed.

- **[Sample Script for Installing Unlocked Packages with Dependencies](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg-sample-script.md)**


    Use this sample script as a basis to create your own script to install packages with dependencies. This script contains a query that finds dependent packages and installs them in the correct dependency order.
