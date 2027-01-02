---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4e4a1f2b7cd234dad7a8b027c60ef43a9d6c512086af4d22b3cad908ebe6671
title: Supported Scratch Org Editions and Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-editions-and-allocations.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-editions-and-allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f588de2ee20913a53c7087f3d6709e6e68695fb707423513461e0a6c24c155
products:
  - Salesforce Platform
---

# Supported Scratch Org Editions and Allocations

Your Dev Hub org is often your production org, and you can enable Dev Hub in these editions: Developer, Enterprise, Unlimited, or Performance. Your Dev Hub edition determines how many scratch orgs you can create. You choose one of the supported scratch org editions each time you create a scratch org.

## Supported Scratch Org Editions

Possible values for the Salesforce edition of the scratch org are:

- Developer
- Enterprise
- Group
- Professional

**note:** Partners can create partner edition scratch orgs: Partner Developer, Partner Enterprise, Partner Group, and Partner Professional. This feature is available only if creating scratch orgs from a Dev Hub in a partner business org. See [Supported Scratch Org Editions for Partners](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/isv_partner_scratch_org_editions.htm) in the _First-Generation Managed Packaging Developer Guide_ for details.

Scratch orgs have these storage limits:

- 500 MB for data
- 50 MB for files

Entities defined as [metadata types](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_types_list.htm) aren’t counted as part of storage allocations in scratch orgs. For more information about entities that are counted against storage allocations, see _Salesforce Help_: [Data and File Storage Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_storage.htm&type=5).

## Supported Dev Hub Editions and Associated Scratch Org Allocations

To ensure optimal performance, your Dev Hub org edition determines your scratch org allocations. These allocations determine how many scratch orgs you can create daily, and how many can be active at a given point.

To try out scratch orgs, sign up for a [Developer Edition org](https://developer.salesforce.com/signup?d=70130000000td6N) on Salesforce Developers, then [enable Dev Hub](https://developer.salesforce.com/docs/platform/sfdx-setup/sfdx-setup-enable-devhub.md).

**note:** If you’re a partner or ISV, your scratch org allocations are likely different. See the _First-Generation Managed Packaging Developer Guide_ for details.

The _active scratch org allocation_ is the maximum number of scratch orgs you can have at any given time based on the edition type. The allocation becomes available if you delete a scratch org or if a scratch org expires. The _daily scratch org allocation_ is the maximum number of successful scratch org creations you can initiate in a rolling (sliding) 24-hour window. Allocations are determined based on the number of scratch orgs created in the preceding 24 hours.

| Edition                    | Active Scratch Org Allocation | Daily Scratch Org Allocation |
| -------------------------- | ----------------------------- | ---------------------------- |
| Developer Edition or trial | 3                             | 6                            |
| Enterprise Edition         | 40                            | 80                           |
| Unlimited Edition          | 100                           | 200                          |
| Performance Edition        | 100                           | 200                          |

## List Active and Daily Scratch Orgs

**note:** If your Salesforce admin provided access to the Dev Hub org using the Free Limited Access license and you can’t run this command, contact your admin for assistance.

To view your scratch org allocations and how many are remaining, run this command in a terminal or command window against your Dev Hub org. Only relevant limits (`ActiveScratchOrgs` and `DailyScratchOrgs`) are shown.

```nolang
sf limits api display --target-org <Dev Hub username or alias>
```

Look for these two limits in the output:

```nolang
Name                                        Remaining   Max
─────────────────────────────────────────── ─────────   ─────────
ActiveScratchOrgs                           198         200
DailyScratchOrgs                            400         400
```

## View Limits for a Scratch Org

To view limits information for a scratch org:

```nolang
sf limits api display --target-org <scratch org username or alias>
```
