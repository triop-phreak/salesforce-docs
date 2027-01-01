---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2b0dba914c251e275f102363ce3459505ac8bf136eca989f6b30e12ed211cc2
title: Ways to Verify a Member's Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_segment_verification_ways.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_ways.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fcea40dbdde4afadd442372c03ff8d068c40a97997cdecd94452cada5d1712f
description: Based on your company's requirements, choose how loyalty process rules and the Promotion Eligibility component verify a member's Data Cloud segments. By default, the system uses Query API for Multiple Data Spaces.
products:
  - Loyalty Management
release: "264"
---
# Ways to Verify a Member's Segments

Based on your company's requirements, choose how loyalty process rules and the Promotion Eligibility component verify a member's Data Cloud segments. By default, the system uses Query API for Multiple Data Spaces.

In Setup, under Loyalty Management Settings, select one of these verification methods:

## Query API for Multiple Data Spaces (Recommended)

Use the Query API for Multiple Data Spaces when segments are available in single or multiple data spaces and the business processes that require information about member segments are executed a limited number of times a day. This method supports Data Cloud One companion orgs and the following member segments:

- Loyalty Program Member
- Individual
- Unified Individual

For more information about the minimum permission required to query the Data Cloud API, see [Data 360 License, Credits, and Permission Set Changes in September through November 2025](https://help.salesforce.com/s/articleView?id=005131350&type=1&language=en_US).

For more information about the permission required to use data spaces, see [Refine Access with Data Spaces Feature Permissions](https://help.salesforce.com/s/articleView?id=release-notes.cdp_rn_2024_winter_data_spaces_enhanced_security.htm&release=246&type=5&language=en_US) and [Manage Feature Access for Data Space-Aware Data Cloud Features](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_feature_access.htm&language=en_US&type=5).

## Other Verification Methods

You can also verufy member's segments using these methods:

- Query API: A legacy method that supports only the default data space and Loyalty Program Member segments.
- Data Graphs: Supports multiple data spaces but requires additional setup to install and deploy data graphs. Data Graphs automatically switches to Query API for Multiple Data Spaces when segments contain mixed member types or batch requests query multiple members at once.

When you use Query API, make sure that the following prerequisites are met:

- You have view permission for all Activation Definition records.
- A Data Cloud Loyalty activation target is created and the segments are published to the target. For more information, see [Create a Data Cloud Loyalty Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_audiences_activation_target.htm&language=en_US&type=5).
- If you manage a large number of segments, distribute them across multiple activations to optimize performance.

- **[Compare Segment Verification Methods](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_eligibility_verification_methods.htm&release=264.0.0&type=5)**  
    Compare the three available methods for verifying a member's Data Cloud segments to determine which best fits your business requirements.