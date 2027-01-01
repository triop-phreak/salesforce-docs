---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7745a7bad406031fb11cfb7e8b019c34def1c362efec7af54753222c0b288353
title: Apply Promotions Based on Members' Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/verify_segment_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.verify_segment_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b4d93d368f80e0232d6eafd78a12c16cda49302513064143897b9bfb5fd3f24
description: When processing a transaction journal, you can apply promotions based on the associated loyalty program member's segment. If you’re using a loyalty program process to process transaction journals, the rule that’s associated with the promotion automatically filters transactions that don’t belong to members who are part of the promotion’s segment. If you’re using a flow to process transactions, an action to determine which promotions are applicable for a member based on their segment. Or, you can use an API to find the member's segment and the promotions associated with the segment.
products:
  - Loyalty Management
release: "264"
---
# Apply Promotions Based on Members' Segments

When processing a transaction journal, you can apply promotions based on the associated loyalty program member's segment. If you’re using a loyalty program process to process transaction journals, the rule that’s associated with the promotion automatically filters transactions that don’t belong to members who are part of the promotion’s segment. If you’re using a flow to process transactions, an action to determine which promotions are applicable for a member based on their segment. Or, you can use an API to find the member's segment and the promotions associated with the segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced and Data Cloud</td></tr></tbody></table>

Complete these prerequisites in Data Cloud before using segment data:

- [Create segments for your loyalty program members](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US).
    
    For example, you can create segments based on the tiers of your loyalty program.
- [Associate promotions with segments](https://help.salesforce.com/s/articleView?id=xcloud.add_segments.htm&type=5&language=en_US).
- [Activate your segments](https://help.salesforce.com/articleView?id=c360_a_add_activation_target.htm&language=en_US) to the [Data Cloud Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_audiences_objects.htm&type=5&language=en_US).

After activating your segments to the Data Cloud Data Model Object, you can either:

- Associate the promotion with the loyalty program process rule that checks and applies the promotion for eligible transaction journals.
    
    A rule that’s associated with a promotion, automatically filters transaction journals based on a set [promotion-based criteria](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_rules.htm&type=5&language=en_US).
- Use the [Get a List of Promotions Applicable for a Member action](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cdp.htm&type=5&language=en_US) to find out the list of promotions that a member is eligible for based on their segment.
    
    You can add this action within a flow by using the Flows Builder declaratively, or as an invocable action.
- Query the Data Cloud Data Model Object by using the [Data Cloud Query API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_query_call_overview.htm) to find out which segments a member is a part of.
    
    After the query confirms the member's segment, customize the template [Apply Promotions flow](https://help.salesforce.com/s/articleView?id=xcloud.track_promotions.htm&type=5&language=en_US) to apply promotions for transactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note After you associate a promotion with a segment, sometimes loyalty program process rules or Flow actions aren’t able to filter members based on their segments when applying promotions. It takes around one hour for loyalty program process rules and Flow actions to update after segments are associated with promotions.