---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38c347063c47b0112f4491d50bcd28d3524486f9f05b7cd57ac29d8bacb7525e
title: CG Cloud Managed Package, Mobile App and Beta Release Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_beta_release_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_beta_release_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5329905162e15bc071a13abf7727ae8d738d067652a47fdc01f4dbfbebd73a68
description: This schedule outlines our next planned major and patch releases for CG Cloud Managed Packages and the CG Mobile app. It also details our planned beta releases for iOS through Apple TestFlight and for Android through Google Play beta testing and their customer testing windows.
products:
  - Consumer Goods
release: "264"
---
# CG Cloud Managed Package, Mobile App and Beta Release Calendar

This schedule outlines our next planned major and patch releases for CG Cloud Managed Packages and the CG Mobile app. It also details our planned beta releases for iOS through Apple TestFlight and for Android through Google Play beta testing and their customer testing windows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> editions that have Consumer Goods enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note We may occasionally skip a planned monthly release or schedule extra out-of-band releases between regular cycles to address urgent bug fixes.

## CG Cloud Managed Packages Monthly Release Calendar

  
| Internal build cycle | Release type | Planned public release |
| --- | --- | --- |
| **Spring '27 (266)** |   |   |
| Spring '27 - General Availability (GA) | Major release | Mon, 22 Feb 2027 |
| 266-Patch-10 | Monthly | Tue, 09 Mar 2027 |
| 266-Patch-14 | Monthly | Tue, 13 Apr 2027 |
| 266-Patch-17 | Monthly | Tue, 11 May 2027 |
| **Winter '27 (264)** |   |   |
| Winter '27 - General Availability (GA) | Major release | Mon, 12 Oct 2026 |
| 264-Patch-11 | Monthly | Wed, 04 Nov 2026 |
| 264-Patch-14 | Monthly | Wed, 02 Dec 2026 |
| 264-Patch-17 | Monthly | Tue, 12 Jan 2027 |

**Note:** We follow a monthly release cadence. A new managed package version is available once the staged rollout to all regions is complete. Installation links for current and previous versions are in [Retail Execution Patch Releases](https://help.salesforce.com/s/articleView?id=ind.cg_reference_patch_releases.htm&type=5&language=en_US) and [TPM Patch Releases](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_patch_releases.htm&type=5&language=en_US).

## CG Cloud Mobile App Monthly Release Calendar

     
| Internal build cycle | App version | Release type | Beta version available (planned) | Testing window closes | Planned public (App Store) release |
| --- | --- | --- | --- | --- | --- |
| **Spring '27 (266)** |   |   |   |   |   |
| 266-Patch-2 | TBD | First external beta candidate | Fri, 01 Jan 2027 | Tue, 02 Feb 2027 | \- |
| 266-Patch-6 | TBD | Last external beta candidate | Fri, 29 Jan 2027 | Tue, 02 Feb 2027 | Fri, 05 Feb 2027 |
| Spring '27 - General Availability (GA) | TBD | Major release | \- | \- | Fri, 05 Feb 2027 |
| 266-Patch-10 | TBD | Monthly | Fri, 26 Feb 2027 | Tue, 02 Mar 2027 | Wed, 03 Mar 2027 |
| 266-Patch-14 | TBD | Monthly | Fri, 02 Apr 2027 | Tue, 06 Apr 2027 | Wed, 07 Apr 2027 |
| 266-Patch-17 | TBD | Monthly | Fri, 30 Apr 2027 | Tue, 04 May 2027 | Wed, 05 May 2027 |
| 264-Patch-6 | 264.0003 | Pre-GA candidate (iOS + Android) | Fri, 25 Sep 2026 | Tue, 29 Sep 2026 | This will become the public release on Fri, 02 Oct 2026 |
| Winter '27 - General Availability (GA) | 264.0003 | Major release | — | — | Fri, 02 Oct 2026 |
| 264-Patch-7 | 264.0004 | Monthly | Fri, 02 Oct 2026 | Tue, 06 Oct 2026 | Wed, 07 Oct 2026 |
| 264-Patch-11 | TBD | Monthly | Fri, 30 Oct 2026 | Tue, 03 Nov 2026 | Wed, 04 Nov 2026 |
| 264-Patch-14 | TBD | Monthly | Fri, 27 Nov 2026 | Tue, 01 Dec 2026 | Wed, 02 Dec 2026 |
| 264-Patch-17 | TBD | Monthly | Fri, 01 Jan 2027 | Tue, 05 Jan 2027 | Wed, 06 Jan 2027 |

**Note:**

- We follow a monthly release cadence.
- **Testing Windows:** We release each beta version on a Friday (through Apple TestFlight on iOS and Google Play beta testing on Android).
    - **Monthly releases:** Each monthly release has one beta version. Your testing window closes the following Tuesday (about 4 days later).
    - **Major releases:** Before a major release, we may provide several beta candidates. They all share one testing window, which closes with the last beta candidate before GA. You don't need to test every beta candidate of a major release. Test the latest one that is available about one week before the window closes.
- **Schedule Variations:** Friday availability dates represent target goals. Because app store review processes (Apple TestFlight and Google Play) dictate our timing, exact availability dates may shift by a day or two.
- **Testing Focus:** Find a What's New/What to Test summary directly inside the beta app (TestFlight on iOS, Google Play on Android) for each build to guide your testing.