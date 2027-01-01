---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b806e5da5a1f5703d65c47574c64962371a46ced95b54b35a5cfdbeda8d1a9cc
title: Data Stream Templates in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fb0dfc0351af5e5398dd64f814afe409a5abb925f10a3d39c195ca3284f391f
description: Use data stream templates to create a mapping template that you can replicate to create data streams. Store the template on the workspace or account level. You can share data stream templates between workspaces and accounts. The data stream template saves formulas used in the original data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream Templates in Marketing Cloud Intelligence

Use data stream templates to create a mapping template that you can replicate to create data streams. Store the template on the workspace or account level. You can share data stream templates between workspaces and accounts. The data stream template saves formulas used in the original data stream.

Use data stream templates when you create an API connector and the API connection requires custom formulas that are used in more than one data stream. We recommend creating a template specifically for that API connector. Use this template when you create a new API data stream of the same source.

- **[Create a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.dato_data_templates_create.htm&release=264.0.0&type=5)**  
    You can create a data stream template for a TotalConnect data stream or an API data stream. To create an API data stream you must have at least one template for the source in your workspace.
- **[Share a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.dato_data_templates_share.htm&release=264.0.0&type=5)**  
    Share data stream templates across accounts and workspaces.
- **[Apply a Data Stream Template](https://help.salesforce.com/s/articleView?id=mktg.dato_data_templates_apply.htm&release=264.0.0&type=5)**  
    Apply data stream templates to create a data stream.