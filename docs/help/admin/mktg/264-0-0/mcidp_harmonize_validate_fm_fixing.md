---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25bf468d4021fd94531348fb6ee5884fdb85b5da08a3f17297c19638ce43a27e
title: MDP Fixing Data in Fix & Maintain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_validate_fm_fixing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c27fe3ba0de9021cb24fbd63227432ebaf3d3a8f873d12bef0c54e649b73ada
description: Use Fix & Maintain to make corrections to source dimensions, harmonized dimensions, and data classification values. There are two ways to fix data. To make bulk changes, export exception reports manually, fix incorrect values, and then import the fixed data. To make a few changes, use in-line editing within Fix & Maintain and make changes directly in Salesforce Marketing Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Fixing Data in Fix & Maintain

Use Fix & Maintain to make corrections to source dimensions, harmonized dimensions, and data classification values. There are two ways to fix data. To make bulk changes, export exception reports manually, fix incorrect values, and then import the fixed data. To make a few changes, use in-line editing within Fix & Maintain and make changes directly in Salesforce Marketing Intelligence Data Pipelines.

- **[MDP Fix Multiple Files Using Import and Export](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing_multiple.htm&release=264.0.0&type=5)**  
    Use import and export to fix multiple files when exceptions occur. There are two types of export options; export and download a file, or use schedule export to export the report at a set time and send to specific recipients.
- **[MDP Fix Single File Using In-Line Edit](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing_single.htm&release=264.0.0&type=5)**  
    To fix an entity inside Fix & Maintain, use in-line editing. A list of your harmonized data, including harmonized dimensions, source dimensions, and data classifications appears in order of least successful harmonization to most successful.
- **[MDP Modify Harmonized Dimension](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing_dim.htm&release=264.0.0&type=5)**  
    If after applying fixes to a harmonized dimension the setup changes by deleting a pattern or adding or removing a dimension, future fixes aren’t saved.