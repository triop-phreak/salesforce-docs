---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7302e5980ef2b7851a539eb57943864369892799fe5c08254c2ecf615b2729
title: Implementation Considerations for Rate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_implementation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_implementation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01001860502c8653149c6ac89f1e23cf601ba895ca7087051a181054c8a549bf
description: Learn about the limitations in Rate Management and the points to keep in mind when you plan your implementation.
products:
  - Revenue Cloud
release: "264"
---
# Implementation Considerations for Rate Management

Learn about the limitations in Rate Management and the points to keep in mind when you plan your implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- To create Unit of Measure records for Rate Management, you must [add picklist values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&type=5&language=en_US) for the Type field on the Unit Of Measure object.
- Rate card entry uses the same default unit of measure that’s defined in the related usage resource record.
- Only Salesforce admins can create and run batch jobs for Rate Management.
- Starting in Summer ’25, admins can choose between decision tables and real-time data for rating procedures. The real-time data option ensures accuracy but impacts performance. Conversely, not using real-time data can enhance performance but requires manual updates of decision tables when base rates, tiers, or adjustments change, or during the quote capture and order lifecycle. To avoid the overhead of manual refreshes and to ensure precise data retrieval, we recommend that you select the data retrieval method that most closely meets your unique needs and performance criteria.
- Real-time data doesn't support the "not matches" or "contains" operators. If you’re using customized decision tables that include these operators, we recommend manually syncing the decision tables.
- Rate Management provides real-time data support for these elements available in the respective procedures.
    
    - Rating Discovery Procedure
        - Get Binding Object Rate Adjustment
        - Get Binding Object Rate Card Entries
    
    - Negotiable Rating Procedure
        - Negotiated Rate Card Entries
        - Negotiated Base Rate
        - Negotiated Volume-Based Rate Adjustment
        - Commitment Rate Adjustment
    
    - For optimized data retrieval while running rating procedures, make sure that the number of decision tables in your org is within the specified limits. To know the maximum number of decision tables supported in an org, see [Business Rules Engine Default Limits](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_default_limits.htm&type=5&language=en_US).