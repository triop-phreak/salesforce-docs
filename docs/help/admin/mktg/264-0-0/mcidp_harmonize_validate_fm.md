---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c86f0c48717e94e0d9d5dea6f94e49438acda965c635844e917e4955d22a6e5
title: MDP Fix and Maintain Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_validate_fm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47ebdf6341a0e799dbe577450cc8d25079f7c1905645798d30d168d031c4c28c
description: Fix & Maintain, part of the Harmonization Center, identifies data that doesn’t adhere to predefined naming conventions or data classifications. In the Harmonization Center landing page, click Fix & Maintain.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Fix and Maintain Interface

Fix & Maintain, part of the Harmonization Center, identifies data that doesn’t adhere to predefined naming conventions or data classifications. In the Harmonization Center landing page, click Fix & Maintain.

## Status Bar

The status bar is split into these sections:

![Fix and Maintain status bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_fixmaintain.png)

1. An overall assessment of your data based on an average of the KPI totals.
2. An assessment of your data based on source dimensions or harmonized dimensions.
3. The percentage of source dimension values compliant with the data classifications you defined.

## KPI Table

Breaks down the Key Performance Indicators (KPIs) for both harmonized dimensions and data classification depending on the toggle setting. The default display shows the KPIs that are underperforming at the top, allowing you to review the entities that need the most attention first.

You can sort the table by:

- **Status** — Sorts the table to show the KPIs doing poorly at the top.
- **Type** — Groups KPIs by type.
- **Name** — Sorts the table alphabetically.

Use the search bar to locate a specific source dimension, harmonized dimension, or data classification value. You can filter the table by selecting an option from the dropdown menu.

- **[MDP Fixing Data in Fix & Maintain](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing.htm&release=264.0.0&type=5)**  
    Use Fix & Maintain to make corrections to source dimensions, harmonized dimensions, and data classification values. There are two ways to fix data. To make bulk changes, export exception reports manually, fix incorrect values, and then import the fixed data. To make a few changes, use in-line editing within Fix & Maintain and make changes directly in Salesforce Marketing Intelligence Data Pipelines.