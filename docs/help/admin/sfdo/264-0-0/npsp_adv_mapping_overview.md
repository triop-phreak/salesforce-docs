---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d7d888aa10e1072899a65e77ee3ed3a2af5f0f388813dd2b11410d3eac05331
title: Advanced Mapping Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_adv_mapping_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_adv_mapping_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc9501ae7bf6c10ae8a8135035e4ccf7b2504ac0292a3fb5c20f3f17c6626b2b
description: Advanced Mapping gives you the flexibility to send data to most Salesforce objects related to Contacts, Accounts, and Opportunities.
products:
  - Nonprofit
release: "264"
---
# Advanced Mapping Overview

Advanced Mapping gives you the flexibility to send data to most Salesforce objects related to Contacts, Accounts, and Opportunities.

Advanced Mapping is the logic that powers the NPSP Data Importer tool. Advanced Mapping gets your data to the right place, whether you use a Gift Entry form, an Elevate donation form, or import a spreadsheet.

Advanced Mapping is already set up to handle typical import, Gift Entry, and Elevate donation form scenarios involving constituent and donation data. For most organizations, very little or no customization of Advanced Mapping is needed.

If you want to add a custom field to a Gift Entry or Elevate form, or import data into a custom field that hasn’t yet been mapped, you’ll need to customize Advanced Mapping.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Making customizations to Advanced Mapping has the biggest payoff when you plan to use the customized mappings repeatedly. If you’re doing a complex, one-time import of custom data, consider a strategy that doesn’t involve the NPSP Data Importer tool, such as Data Loader. For more information on Data Loader, see the [Data Loader Guide](https://resources.docs.salesforce.com/230/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf). To review how the NPSP Data Importer tool works, see [How NPSP Data Importer Processes Data](https://help.salesforce.com/s/articleView?id=sfdo.npsp_how_process_works.htm&release=264.0.0&type=5 "Find out more about the import process.").

See Also:

- [Enable and Convert to Advanced Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_data_importer.htm&release=264.0.0&type=5 "Prepare your organization for importing data from spreadsheets by following these NPSP Data Importer set up instructions.")
- [Customize Advanced Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_use_advanced_mapping.htm&release=264.0.0&type=5 "Customize Advanced Mapping for data import if you want to map data into an object or field that hasn't yet been mapped.")
- [Extend NPSP Data Importer with Advanced Mapping](https://trailhead.salesforce.com/en/content/learn/projects/extend-npsp-data-importer-with-advanced-mapping) Trailhead module