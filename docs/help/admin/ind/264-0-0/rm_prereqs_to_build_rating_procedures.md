---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8bbb1e195d454f0c1715be67359df199f732d338f4b0177e107c9cf2e04d968
title: Prerequisites for Building Rating Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_prereqs_to_build_rating_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_prereqs_to_build_rating_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d8f7eda3586083640a106cf0e00f82919564887d0e2dc36283f8c81cfe8b754
description: Before you create rating procedures and add elements to them, complete these prerequisites.
products:
  - Revenue Cloud
release: "264"
---
# Prerequisites for Building Rating Procedures

Before you create rating procedures and add elements to them, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Users must have the Rate Management Design Time user permission to:

- Create context definitions.
- Create, edit, and activate a decision table in Rate Management.
- Create, update, and delete rating procedures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Rate Management doesn't support CSV based decision tables and decision matrices.

Create custom lookup tables or use the predefined tables in the Rate Management solution. See [Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.bre_lookup_table_element.htm&type=5&language=en_US). By default, Salesforce provides these lookup tables.

- To create, update, and delete rating procedures when rates are non negotiable, use these lookup tables:
    
    - Rate Card Entries 2
    - Rate Adjustment by Volume Entries 2
    - Rate Adjustment by Tier Entries 2
    - Rate Adjustment by Attribute Entries 2
- To create, update, and delete rating procedures when rates are negotiable, use these lookup tables:
    
    - Rate Card Entries 2
    - Rate Adjustment by Volume Entries 2
    - Rate Adjustment by Tier Entries 2
    - Asset Rate Card Entry 2
    - Asset Rate 2
    - Asset Volume-based Rate Adjustment 2
    - Asset Tier-based Rate Adjustment 2
    - Tier-based Rate Adjustment by Rate Card Entry ID
    - Volume-based Rate Adjustment by Rate Card Entry ID
    - Binding Object Rate Card Entry 2
    - Binding Object Rate 2
    - Binding Object Volume-based Rate Adjustment 2
    - Binding Object Tier-based Rate Adjustment 2
    - Commitment-based Rate Adjustment

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Enable Transaction Management to view and invoke the asset-based lookup tables involved in the negotiable rating procedure. Alternatively, create your own lookup tables.

- Enable the use of context definitions. The Rate Management solution includes its own predefined context definition called RateManagementContext for mapping the Usage Ratable Summary object. To customize parts of this context definition for reuse, extend or clone it, and make modifications. See [Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US).
- To map the variables that don’t have context tags, create a constant resource. Constants are resource types that act as placeholders for fixed values in rating procedures for inputs, outputs, and other values passed from a rating element. See[Create a Constant Resource](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&type=5&language=en_US).

#### See Also

- [Enabling Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US)