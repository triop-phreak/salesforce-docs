---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e96c5af99c33546efec27e3df09b6f94c9bf031c1b145b5c59fda07471c2711
title: View All Package Versions in the Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/build-first-gen-dx/sfdx-dev-build-man-pack-viewinfo-all-pack.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-man-pack-viewinfo-all-pack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ce944c7b5340180cae7bb3c849cb7a959f4142e7938261d8e6f794a7a3a6411
products:
  - AppExchange
---

# View All Package Versions in the Org

View the details about all package versions in the org.

1.  From the project directory, run the `list` command.

    `sf package1 version list`

    The output is similar to this example. When you view the package versions, the list shows a single package for multiple package versions.

    ```nolang

    METADATAPACKAGEVERSIONID  METADATAPACKAGEID   NAME  VERSION  RELEASESTATE  BUILDNUMBER
    ────────────────────────  ──────────────────  ────  ───────  ────────────  ───────────
    04txx000000069oAAA        033xx00000007coAAA  r00   1.0.0    Released      1
    04txx000000069tAAA        033xx00000007coAAA  r01   1.1.0    Released      1
    04txx000000069uAAA        033xx00000007coAAA  r02   1.2.0    Released      1
    04txx000000069yAAA        033xx00000007coAAA  r03   1.3.0    Released      1
    04txx000000069zAAA        033xx00000007coAAA  r04   1.4.0    Released      1
    ```

**See Also**

- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference)
