---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b3bfcd08288dcd2c925018b431d2658404a3627fbd60029e807313bda51aab1
title: View Information About a Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/build-first-gen-dx/sfdx-dev-build-man-pack-viewinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-man-pack-viewinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe2a5b66d30d3d0b05f62b358af069498cea796f4f2137671577801d980410e
products:
  - AppExchange
---

# View Information About a Package

View the details about a specific package version, including its metadata package ID, package name, release state, and build number.

1.  From the project directory, run this command, supplying a package version ID.

    `sf package1 version display -i 04txx000000069yAAA`

    The output is similar to this example.

    ```nolang

    METADATAPACKAGEVERSIONID  METADATAPACKAGEID   NAME  VERSION  RELEASESTATE  BUILDNUMBER
    ────────────────────────  ──────────────────  ────  ───────  ────────────  ───────────
    04txx000000069yAAA        033xx00000007coAAA  r03   1.3.0    Released      1
    04txx000000069yAAA        033xx00000011coAAA  r03   1.4.0    Released      1
    ```

- **[View All Package Versions in the Org](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-man-pack-viewinfo-all-pack.md)**


    View the details about all package versions in the org.

- **[Package IDs](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-package-ids.md)**


    When you work with packages using the CLI, the package IDs refer either to a unique package or a unique package version.

**See Also**

- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference)
