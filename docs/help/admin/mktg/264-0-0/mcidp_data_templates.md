---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4f28a226ea49902ca35bb680dc5b35e89bc77dbd268810d787f2996b6840b43
title: Data Stream Templates in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 171a1bae153f0c8d5d10ec6ddce6d8e3025f9b207bad4ecc2fa4109961ddd43f
description: Use data stream templates to create a mapping template that you can replicate to create data streams. Store the template on the workspace or account level. You can share data stream templates between workspaces and accounts. The data stream template saves formulas used in the original data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream Templates in MDP

Use data stream templates to create a mapping template that you can replicate to create data streams. Store the template on the workspace or account level. You can share data stream templates between workspaces and accounts. The data stream template saves formulas used in the original data stream.

Use data stream templates when you create an API connector and the API connection requires custom formulas that are used in more than one data stream. We recommend creating a template specifically for that API connector. Use this template when you create a new API data stream of the same source.

- **[Create a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_templates_create.htm&release=264.0.0&type=5)**  
    You can create a data stream template for a TotalConnect data stream or an API data stream. To create an API data stream you must have at least one template for the source in your workspace.
- **[Share a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_templates_share.htm&release=264.0.0&type=5)**  
    Share data stream templates across accounts and workspaces.
- **[Apply a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_templates_apply.htm&release=264.0.0&type=5)**  
    Apply data stream templates to create a data stream.