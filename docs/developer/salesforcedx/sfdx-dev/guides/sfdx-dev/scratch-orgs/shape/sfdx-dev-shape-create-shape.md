---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6870ad145be7e9560fb09641826ece964178e96d177c775f7517d03bab109a07
title: Create and Manage Org Shapes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/shape/sfdx-dev-shape-create-shape.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-create-shape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 256c1a3314044543535fdc2b5683d92ab69d6e8b2dab79ab291ca962dfce1329
products:
  - Salesforce Platform
---

# Create and Manage Org Shapes

Create an org shape to mimic the baseline setup (features, limits, edition, and Metadata API settings) of a source org without the extraneous data and metadata. If the features, settings, or licenses of that org change, you can capture those updates by recreating the org shape. You can have only one active org shape at a time. Org shapes are internal system files and aren’t viewable.

An org shape captures Metadata API settings, not all metadata types. For example, customizations that appear in the org, such as Lightning Experience Themes, aren’t included as part of org shape. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) in the _Metadata API Guide_ for the complete list.

An org shape includes org preference and permissions. It doesn’t include data entries such as [AddressSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_addresssettings.htm).

**important:** Scratch org shapes are associated with a specific Salesforce release. Be sure to recreate the org shape after the source org is upgraded to the new Salesforce release.

1.  Authorize both your Dev Hub org and the source org. Run this command for each org.

    ```nolang
    sf auth web login --alias
    ```

2.  Create the org shape for the source org. This command kicks off an asynchronous process to create the org shape.

    ```nolang
    sf org create shape --target-org <source org username/alias>
    Successfully created org shape for 3SRB0000000TXbnOCG.
    ```

3.  Check the status of the `shape:create` command.

    ```nolang
    sf org shape list
    ```

    ```nolang
    === Org Shapes
    ALIAS  USERNAME  ORG ID             SHAPE STATUS CREATED BY CREATED DATE
    ────── ──────── ────────────────── ──────────── ────────── ─────────────
    SrcOrg me@my.org 00DB1230000Ifx5MAC InProgress   me@my.org  2020-08-06

    ```

    You can use the org shape after the status is `Active`:

    ```nolang
    === Org Shapes
    ALIAS   USERNAME  ORG ID            SHAPE STATUS CREATED BY   CREATED DATE
    ────── ───────── ────────────────── ──────────── ──────────── ────────────
    SrcOrg me@my.org 00DB1230000Ifx5MAC Active       me@my.org    2020-08-06

    ```

If you run the `sf org create shape` command again for this org, the previous shape is marked inactive and replaced by a new active shape.

If you don’t want to create scratch orgs based on this shape, you can delete the org shape. To delete an org shape:

```nolang
sf org delete shape --target-org <username/alias>
```
