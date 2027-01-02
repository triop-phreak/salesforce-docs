---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c5deebe9572f034b30c411f5ee7346966488c993eb908188c4beaca74238dd7
title: Delete an Unlocked Package or Package Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-package-deletion.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-package-deletion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9da88cc1b2f48a8f05d7139e3eec10f3b760db9e6110746ea0a3964afe4f5750
products:
  - Salesforce Platform
---

# Delete an Unlocked Package or Package Version

Use the `sf package version delete` and `sf package delete` to delete packages and package versions that you no longer need.

To delete a package or package version, users need the Delete Second-Generation Packages user permission. Before you delete a package, first delete all associated package versions.

| Package Type                       | Can I delete beta packages and package versions? | Can I delete released packages and package versions? |
| ---------------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| Second-Generation Managed Packages | Yes                                              | No                                                   |
| Unlocked Packages                  | Yes                                              | Yes                                                  |

## Considerations for Deleting a Package or Package Version

- Deletion is permanent.
- Attempts to install a deleted package version will fail.
- Before deleting, ensure that the package or package version isn’t referenced as a dependency.

## Examples

```nolang
$ sf package delete -p "Your Package Alias"
```

```nolang
$ sf package delete -p 0Ho...
```

```nolang
$ sf package version delete -p "Your Package Version Alias"
```

```nolang
$ sf package version delete -p 04t...
```

These CLI commands can’t be used with first-generation managed packages or package versions. To delete a first-generation managed package, see [View Package Details ](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/isv_viewing_package_details.htm)in the _First-Generation Managed Packaging Developer Guide_.
