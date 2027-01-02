---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b985b4ff54ca60a174781d37326a6ba604dabaca579bc284e1250e0f0b40eb58
title: Which Package Types Can Your Package Depend On?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-dependency-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-dependency-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcbe3ae5e3c1d06970791c9051974cce41589bd3cf099788c6d1f90921a8dd1c
products:
  - AppExchange
---

# Which Package Types Can Your Package Depend On?

Both second-generation managed packaging (managed 2GP) and unlocked packaging let you easily develop small interdependent packages and share logic between them. If you design your app to rely on small modular packages, both package creation and package installation are faster, and you’re less likely to hit limits.

To develop small, modular packages, you create dependencies between your packages. A package dependency is when metadata contained in one package depends on metadata contained in another package. These dependencies allow you to extend the functionality of the base package with components and metadata in a separate extension package.

When working with packaging, only certain combinations of packages are supported.

|                   | Can a Managed 1GP Depend on a ... | Can a Managed 2GP Depend on a ... | Can an Unlocked Package Depend on a ... | Can an Unmanaged Package Depend on a ... |
| ----------------- | --------------------------------- | --------------------------------- | --------------------------------------- | ---------------------------------------- |
| Managed 1GP       | Yes                               | Yes                               | Yes                                     | No                                       |
| Managed 2GP       | No^1                         | Yes                               | Yes                                     | No                                       |
| Unlocked package  | Not recommended                   | Not recommended                   | Yes                                     | No                                       |
| Unmanaged package | Not recommended                   | Not recommended                   | Not recommended                         | No                                       |

^1This dependency isn’t supported, and we block the installation of managed 2GP packages in managed 1GP packaging orgs.

**See Also**

- [Create Dependencies Between Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_dependencies.htm)
- [Considerations for Promoting Packages with Dependencies](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/dev2gp_considerations_pkg_dependency.htm)
