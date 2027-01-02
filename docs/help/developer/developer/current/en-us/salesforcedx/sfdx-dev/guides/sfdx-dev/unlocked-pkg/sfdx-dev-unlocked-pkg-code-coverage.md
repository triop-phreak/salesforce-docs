---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae0ee296048c5306800f9788f1a17824030424f2da24c8ce59ad0acd6c6217a2
title: Code Coverage for Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-code-coverage.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-code-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d903690d522d6b9784f2bc91b9844dffa12a48719504e1564470e9a5e908523a
products:
  - Salesforce Platform
---

# Code Coverage for Unlocked Packages

Before you can promote and release an unlocked package, the Apex code must meet a minimum 75% code coverage requirement. You can install package versions that don't meet code coverage requirements only in scratch orgs and sandboxes.

**important:** Unlocked package versions that were promoted to the released state before Winter ‘21 aren’t subject to code coverage requirements.

To compute code coverage using Salesforce CLI, use the `--code-coverage` parameter when you run the `sf package version create` command.

Package version creation can take longer to complete when code coverage is being computed, so consider when in the development cycle to include the code coverage parameter. You can choose to skip code coverage, and you can skip all validation by specifying the `--skip-validation` parameter. You can promote package versions only if they’re validated and meet code coverage requirements.

View code coverage information for a package version using `sf package version list` with the `--verbose` parameter, or the `sf package version report` command in Salesforce CLI.

We don’t calculate code coverage for org-dependent unlocked packages.
