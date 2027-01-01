---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62f68751b07ffc2b71b9461767bf6cd1acac7dcf21146d876dcefe74fec19ab6
title: Clean Room Collaboration Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_use_case_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_use_case_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14bec0f12f0a44c8689995d7273589d781ee8a00499a3f0399752fe75cc6236e
description: A collaboration template contains details about the required metadata attributes and the terms of the collaboration. Providers can create custom collaboration templates that support multiple use cases. If you’re a provider using Data 360 clean rooms, you can also use Salesforce-provided templates.
products:
  - Data 360
release: "264"
---
# Clean Room Collaboration Templates

A collaboration template contains details about the required metadata attributes and the terms of the collaboration. Providers can create custom collaboration templates that support multiple use cases. If you’re a provider using Data 360 clean rooms, you can also use Salesforce-provided templates.

Each use case template contains these components.

 
| Component | Description |
| --- | --- |
| Access permissions | The functions that each role can perform, such as contributing data, querying, and accessing results. |
| Metadata | The mandatory and optional attributes needed for the use case. |
| Allowed queries | The queries and associated SQL snippets to support the use case. All clean room queries are in SQL. |
| Results | The granularity of the results, and where they’re returned. |
| Privacy rules | The privacy measures, such as minimum thresholds, row-level restrictions, and query limits. |
| Query Parameters | The filters applied on the attributes for added insights, such as segment and date range. |

- **[Salesforce-Provided Collaboration Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_sf_collaboration_templates.htm&release=264.0.0&type=5)**  
    Data 360 provides a predefined template to identify segments that overlap. If you’re initiating a collaboration by allowlisting a trusted provider, use the Salesforce-provided collaboration template for the collaboration.
- **[Custom Collaboration Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collaboration_templates.htm&release=264.0.0&type=5)**  
    Custom collaboration templates are JSON files that providers create to specify the required metadata attributes and the terms of a clean room collaboration. A custom template can support multiple use cases and multiple queries under each use case. To create a custom template, copy the sample JSON, specify the field values, and package the template into a clean room package. Or download the sample JSON from Data 360 Setup when you’re creating the clean room package.