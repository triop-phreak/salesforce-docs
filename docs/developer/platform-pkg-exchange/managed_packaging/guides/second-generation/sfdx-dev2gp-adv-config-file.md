---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bb2fcbf009c5f40a7353f04e97648f229d5639e2117e6e812f91487782d66c3
title: Advanced Project Configuration Parameters for Second-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev2gp-adv-config-file.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev2gp-adv-config-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ade7238ef270d66918db71775abb93aa99497a50e1c2b08ef4cf193fa5b082c
products:
  - AppExchange
---

# Advanced Project Configuration Parameters for Second-Generation Managed Packages

As your managed 2GP package development becomes more complex, consider including these optional parameters in your `sfdx-project.json` file.

| Name                            | Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| apexTestAccess                  | **Required?** No **Default if Not Specified:** None Assign permission sets and permission set licenses to the user in context when your Apex tests run at package version creation. See [Specify Unpackaged Metadata or Apex Access for Package Version Creation Tests for Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-unpackaged-md.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| branch                          | **Required?** No **Default if Not Specified:** None. If your package has an associated branch, but your package dependency is associated with a different branch, use this format. If your package has an associated branch, but your package dependency doesn’t have an associated branch, use this format. See [Use Branches in Second-Generation Managed Packaging](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-use-branches.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| calculateTransitiveDependencies | **Required?** No **Default if Not Specified:** false Enables the calculation of the package’s indirect dependencies. A package can have multiple levels of dependencies, where pkgC depends on pkgB, and pkgB depends on pkgA, for example. By default, you list all of a package’s dependencies, including indirect (transitive) dependencies. When calculateTransitiveDependencies is set to `true`, you specify a package’s direct dependencies only, and the indirect dependencies are calculated for you. See the dependencies parameter’s description for example configurations in the `sfdx-project.json` file. calculateTransitiveDependencies also enables you to generate a hierarchical graph of a package version’s dependencies. To generate the dependencies graph, run the `package version displaydependencies` CLI command. See [package version displaydependencies](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_package_commands_unified.htm#cli_reference_package_version_displaydependencies_unified) in the _Salesforce CLI Command Reference_.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| dependencies                    | **Required?** No **Default if Not Specified:** None Specify the dependencies on other packages. To specify dependencies for managed packages within the same Dev Hub, use either the package version alias or a combination of the package name and the version number. To specify dependencies for managed packages outside of the Dev Hub use: To set the dependency, you can use the [keywords](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_config_keywords.htm) RELEASED or LATEST for the version number. To denote dependencies with package IDs instead of package aliases, use: The `0Ho` ID if you specify the package ID along with the version number; or The `04t` ID if you specify only the package version ID. If the package has more than one dependency, provide a comma-separated list of packages in the order of installation. For example, if a package depends on the package Expense Manager - Util, which in turn depends on the package External Apex Library, the package dependencies are: If you set the calculateTransitiveDependencies parameter to `true`, you specify the package’s direct dependencies only, and the indirect (transitive) dependencies are calculated for you. For example, if calculateTransitiveDependencies is enabled and the package depends on the package Expense Manager - Util, which in turn depends on the package External Apex Library, the package dependency is: See: [Considerations for Promoting Packages with Dependencies](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-considerations-pkg-dependency.md) |
| postInstallScript               | **Required?** No **Default if Not Specified:** None. An Apex script that runs automatically in the subscriber org after the managed package is installed or upgraded.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| postInstallURL                  | **Required?** No **Default if Not Specified:** None. A URL to post-install instructions for subscribers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| releaseNotesUrl                 | **Required?** No **Default if Not Specified:** None. A URL to release notes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| scopeProfiles                   | **Required?** No **Default if Not Specified:** false. The scopeProfiles parameter is a child of packageDirectories. If you set scopeProfiles to true for a package directory, profile settings from only the package directory being packaged are included, and profile settings outside of that package directory are ignored. When you set scopeProfiles to false (the default value), the new package version includes relevant pieces of profile settings in any package directory defined in `sfdx-project.json`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| unpackagedMetadata              | **Required?** No **Default if Not Specified:** None See [Specify Unpackaged Metadata or Apex Access for Package Version Creation Tests for Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-unpackaged-md.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| uninstallScript                 | **Required?** No **Default if Not Specified:** None. An Apex script to run automatically in the subscriber org before the managed package is uninstalled.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

Example apexTestAccess:

```nolang
 "apexTestAccess": {
               "permissionSets": [
                   "Permission_Set_1",
                   "Permission_Set_2"
               ],
               "permissionSetLicenses": [
                   "SalesConsoleUser"
               ]
           }

```

Example branch:

```nolang
"dependencies": [
    {
    "package": "pkgB",
    "versionNumber": "1.3.0.LATEST",
    "branch": "featureC"
   }
]

```

Example branch:

```nolang
"dependencies": [
    {
    "package": "pkgB",
    "versionNumber": "1.3.0.LATEST",
    "branch": ""
    }
]

```

Example dependencies:

```javascript
"dependencies": [
   {
      "package": "MyPackageName@1.1.0.1"
   }
]
```

Example dependencies:

```javascript
"dependencies": [
   {
      "package": "MyPackageName",
      "versionNumber": "1.1.0.RELEASED"
   }
]
```

Example dependencies:

```javascript
"dependencies": [
   {
      "package": "04txxx"
   }
]
```

Example dependencies:

```javascript
"dependencies": [
   {
      "package" : "External Apex Library - 1.0.0.4"

         },
   {
      "package": "Expense Manager - Util",
      "versionNumber": "4.7.0.RELEASED"

   }
]
```

Example dependencies:

```javascript
"dependencies": [
   {
      "package": "Expense Manager - Util",
      "versionNumber": "4.7.0.RELEASED"

   }
]

```

**See Also**

- [Project Configuration File for a Second-Generation Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev2gp_config_file.htm)
