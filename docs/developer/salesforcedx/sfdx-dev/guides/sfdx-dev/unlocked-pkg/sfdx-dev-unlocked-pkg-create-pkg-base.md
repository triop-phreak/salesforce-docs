---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 060458a1a87b5debdf90e8da5db35fa0abd38c43db413f11d45be3feb5e500da
title: Create and Update an Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-create-pkg-base.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127dcb1d577fbf43df3a3d19d84aaf5c3bbff089948dac4193016fc880be807a
products:
  - Salesforce Platform
---

# Create and Update an Unlocked Package

When you’re ready to test or share your package, use the `sf package create` command to create a package.

If you are using a namespace, specify the package namespace in the sfdx-project.json file. To learn more, see [Understanding Namespaces](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-plan-namespaces.md).

To create the package, change to the project directory. The name becomes the package alias, which is automatically added to the project file. You can choose to designate an active Dev Hub org user to receive email notifications for Apex gacks, and install, upgrade, or uninstall failures associated with your packages.

```nolang
sf package create --name "Expenser App" --package-type Unlocked --path  \
"expenser-main" --target-dev-hub my-hub --error-notification-username me@devhub.org
```

The output is similar to this example.

```nolang
sfdx-project.json has been updated.
Successfully created a package. 0HoB00000004CzHKAU
=== Ids
NAME        VALUE
──────────  ──────────────────
Package Id  0HoB00000004CzHKAU
```

## Metadata Limits in Unlocked Packages

| Metadata in package      | Limit        |
| ------------------------ | ------------ |
| Number of Metadata Files | 10,000 files |
| Total Metadata File Size | 600 MB       |

## Update the Package

To update the name, description, or the user to receive error notifications of an existing package, use this command.

```nolang
sf package update --package "Expense App" --name "Expense Manager App" \
--description "New Description" --error-notification-username me2@devhub.org
```

**note:** You can’t change the package namespace or package type after you create the package.
