---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2b9e7f538328130f9adf85621bcd45a2e34199292eaaf7ac05318f67aa0396
title: Interest Tags for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ac98d1a11af669f934b1553b4c0f311b24e13248b7d1f8f8951495da8ea99c
description: Tag evergreen Manufacturing records with product interests, program preferences, and business priorities so sales, service, and rebate teams can personalize engagement.
products:
  - Manufacturing
release: "264"
---
# Interest Tags for Manufacturing Cloud

Tag evergreen Manufacturing records with product interests, program preferences, and business priorities so sales, service, and rebate teams can personalize engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Interest Tags object is a virtual object on the Topic object. Access to Interest Tags requires access to Topics for objects. Before setting up Interest Tags, turn on Topics for objects and configure user permissions for Topics. These permissions also control Interest Tag permissions. Then, select the Manufacturing Cloud objects you want to show the Interest Tag component.

## Before You Begin

Interest Tags is a virtual object on the Topic object. Before setting up Interest Tags:

- Turn on Topics for objects.
- Configure Topics user permissions, which also control Interest Tags access.
- Select the Manufacturing Cloud objects where the Interest Tag component appears.

## Use Case

A manufacturer serves original equipment manufacturers, distributors, dealers, and direct buyers with different product interests. Interest Tags captures that context on records instead of leaving it in emails, call notes, or individual memory. Category hierarchies provide a consistent vocabulary, and reports reveal recurring interests.

**Impact:** Give sales, service, and rebate teams shared context so they can target outreach and identify audiences for product or program launches.

## Key Features

Interest Tags give teams a structured way to capture and analyze customer intelligence:

- Tag key records: Add interests and priorities to accounts, contacts, sales agreements, opportunities, cases, and rebate records.
- Category hierarchy: Organize tags into a consistent hierarchy.
- Reports and dashboards: Analyze recurring interests across records.
- Configurable placement: Choose the objects where the Interest Tag component appears.

To learn how to set up interest tags, see [Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_interest_tags.htm&language=en_US&type=5).