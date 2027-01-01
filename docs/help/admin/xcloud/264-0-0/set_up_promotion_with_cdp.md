---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5f477e0b22cb931375230daa29bbaf181acc3f098c769ee4aaac46ea8841d4
title: Set Up Promotions with Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_promotion_with_cdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_promotion_with_cdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 929892930dab7399385f357c7d5fbb3e4d775591367da035e26b94f30920def7
description: To identify and create the right promotions for the right customers, associate promotions with Data Cloud segments.
products:
  - Loyalty Management
release: "264"
---
# Set Up Promotions with Data Cloud

To identify and create the right promotions for the right customers, associate promotions with Data Cloud segments.

- **[Add Segments](https://help.salesforce.com/s/articleView?id=xcloud.add_segments.htm&release=264.0.0&type=5)**  
    You can add the segments targeted for a particular promotion.
- **[Send Loyalty Promotion Segments to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.create_data_extension.htm&release=264.0.0&type=5)**  
    Use Marketing Cloud Connect or custom import or export jobs to send Loyalty Promotion Segment and Loyalty Promotion data to Marketing Cloud Engagement and send campaigns to the members.
- **[Apply Promotions Based on Members' Segments](https://help.salesforce.com/s/articleView?id=xcloud.verify_segment_membership.htm&release=264.0.0&type=5)**  
    When processing a transaction journal, you can apply promotions based on the associated loyalty program member's segment. If you’re using a loyalty program process to process transaction journals, the rule that’s associated with the promotion automatically filters transactions that don’t belong to members who are part of the promotion’s segment. If you’re using a flow to process transactions, an action to determine which promotions are applicable for a member based on their segment. Or, you can use an API to find the member's segment and the promotions associated with the segment.