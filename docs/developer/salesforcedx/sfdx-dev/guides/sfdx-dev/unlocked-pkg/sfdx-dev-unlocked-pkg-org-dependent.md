---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 527ead1b2ffa55dc499ccb7bda21d8e8fd50f771c1201a232a690d5c17d1d111
title: Create Org-Dependent Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-org-dependent.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-org-dependent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cd64515ef621d3eaf14221474b897f9ed2ebfd473a782645af1684b61f0e9a7
products:
  - Salesforce Platform
---

# Create Org-Dependent Unlocked Packages

Org-dependent unlocked packages are a variation of unlocked packages that allow you to create packages that depend on unpackaged metadata in the org where you plan to install the package (installation org).

|                     |                                              |
| ------------------- | -------------------------------------------- |
| To create packages: | Create and Update Second-Generation Packages |

Untangling your production org metadata can be a daunting project. But now you have a solution that enables you to package metadata without completely accounting for all metadata dependencies: org-dependent unlocked packages. When you use org-dependent unlocked packages, metadata validation occurs during package installation, instead of during package version creation.

Longstanding and large production orgs often accumulate large amounts of metadata that are difficult to modularize when adopting a package-based Application Lifecycle Management (ALM) approach. Instead, you can package metadata that depends on unpackaged metadata in the installation org.

**note:** Org-dependent unlocked packages are a variation of unlocked packages, and not a separate package type. They follow the same [package development steps](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_workflow.htm), and use the same supported [metadata types](https://developer.salesforce.com/docs/success/metadata-coverage-report/references/coverage-report/metadata-coverage-report.html) as unlocked packages.

To create an org-dependent unlocked package, specify the `orgdependent` CLI parameter on the `sf package create` CLI command.

```nolang
sf package create -t Unlocked -r force-app -n MyPackage --org-dependent
```

| Scenario                                                   | Unlocked Packages                                                                                                                                                                                      | Org Dependent Unlocked Packages                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build once, install anywhere                               | Yes                                                                                                                                                                                                    | No. These packages are designed for specific production and sandbox orgs. You can install them only in orgs that contain the metadata that the package depends on.                                                                                                                                                                                       |
| Dependency validation                                      | Occurs during package version creation                                                                                                                                                                 | Occurs during package installation                                                                                                                                                                                                                                                                                                                       |
| Can depend on other packages                               | Yes                                                                                                                                                                                                    | No                                                                                                                                                                                                                                                                                                                                                       |
| Requires dependencies to be resolved to create the package | Yes                                                                                                                                                                                                    | No                                                                                                                                                                                                                                                                                                                                                       |
| Supported metadata types                                   | See the unlocked packaging channel of the [Metadata Coverage Report.](https://developer.salesforce.com/docs/success/metadata-coverage-report/references/coverage-report/metadata-coverage-report.html) | See the unlocked packaging channel of the [Metadata Coverage Report](https://developer.salesforce.com/docs/metadata-coverage/).                                                                                                                                                                                                                          |
| Recommended development and testing environment            | Use scratch orgs to develop and test your unlocked packages.                                                                                                                                           | Use a sandbox that contains the dependent metadataConsider enabling [Source Tracking in Sandboxes](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_sandboxes_source_tracking.htm) to develop your org-dependent unlocked package. Then, test the package in a sandbox org before installing it in your production org. |
| Code coverage requirement                                  | Before you can promote and release an unlocked package, the Apex code must meet a minimum 75% code coverage requirement.                                                                               | We don’t calculate code coverage, but we recommend that you ensure the Apex code in your package is well tested.                                                                                                                                                                                                                                         |

To review which of your packages are org-dependent unlocked packages, use `sf package list --verbose`.
