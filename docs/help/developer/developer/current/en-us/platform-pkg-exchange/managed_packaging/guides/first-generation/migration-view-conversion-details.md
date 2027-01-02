---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83a549bf6c1eec1b9ff2940fba1bc76e5007ddbd443c2e8179a5629759ef7743
title: View Details about Your Converted 2GP Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-view-conversion-details.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-view-conversion-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b6dd80186ee08e3120fe44be7ee2aa5d142ee59322b6653537f0d0ec3e1df44
products:
  - AppExchange
---

# View Details about Your Converted 2GP Package

So you’ve converted your 1GP package to a 2GP package. You can use one of two Salesforce CLI commands to retrieve details about your 2GP packages.

To see details about the new managed 2GP package, run:

```nolang
sf package list --verbose
```

In the verbose command output, there's a column labeled Converted From Package Id. When that field is populated it indicates that the package was originally created using 1GP, and has been converted to 2GP. The 033 ID that displays in that column maps to the original 1GP package.

To see details about the new managed 2GP package version, run:

```nolang
sf package version list
```

If the value in the Released column of the command output is `false`, this indicates that the package is a beta package version, and you must promote the package to the managed-released state before you migrate the package. See [Get Ready to Promote and Release a Second-Generation Managed Package Version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_get_ready_promote.htm).

The package convert command creates a new managed 2GP package, and a new managed 2GP package version, and both are now associated with your Dev Hub org. The association between the Dev Hub org and your package can’t be changed. And you can't associate the package with a second, separate Dev Hub org. This means any subsequent package conversions you initiate for this package, must be associated with the Dev Hub org you specified the first time you converted a particular package.
