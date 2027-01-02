---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 272ea939cc64cc17c0ebb4c73a507ad2decc48b81f0b60c773db803b0b3e22d4
title: Delete a Second-Generation Managed Package or Package Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-package-deletion.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-package-deletion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41fba5787c7eb2a2ff08d8193e1dc2df257a50a5b226402666b692cd0c7152af
products:
  - AppExchange
---

# Delete a Second-Generation Managed Package or Package Version

Use the `sf package version delete` and `sf package delete` commands to delete packages and package versions that you no longer need.

To delete a package or package version, users need the Delete Second-Generation Packages user permission. Before you delete a package, first delete all associated package versions.

| Package Type                       | Can I delete beta packages and package versions? | Can I delete released packages and package versions? |
| ---------------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| Second-Generation Managed Packages | Yes                                              | No                                                   |
| Unlocked Packages                  | Yes                                              | Yes                                                  |

**Considerations for Deleting a Package or Package Version**

- Deletion is permanent.
- Attempts to install a deleted package version will fail.
- Before deleting, ensure that the package or package version isn’t referenced as a dependency.

**Examples:**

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

These CLI commands can’t be used with first-generation managed packages or package versions. To delete a first-generation managed package, see [View Package Details](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/isv_viewing_package_details.htm)in the _First-Generation Managed Packaging Developer Guide_.
