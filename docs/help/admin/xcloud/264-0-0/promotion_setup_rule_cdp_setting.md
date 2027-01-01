---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fc5fa0a5d69b15edc0dbf09cc30bd083b661f9b3ce2b582ff69d5f8f2b65e2b
title: Verify Member’s Data Cloud Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_rule_cdp_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_cdp_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f56fb0c7ab30740b8dfdf7974dbbaa09fc29cf03e0a78d55516da39549f2021
description: Rules related to promotions in loyalty program processes can filter member transactions based on whether the member belongs to the promotion’s Data Cloud segment. The Promotion Eligibility component on Loyalty Program Member, Contact, and Account records can categorize promotions based on whether the member belongs to the promotion’s Data Cloud segment. You can segment based on the loyalty program members or contacts in your org in Data Cloud. Admins can decide how loyalty program process rules and the Promotion Eligibility component verify a member’s Data Cloud segment before processing transactions and categorizing promotions.
products:
  - Loyalty Management
release: "264"
---
# Verify Member’s Data Cloud Segment

Rules related to promotions in loyalty program processes can filter member transactions based on whether the member belongs to the promotion’s Data Cloud segment. The Promotion Eligibility component on Loyalty Program Member, Contact, and Account records can categorize promotions based on whether the member belongs to the promotion’s Data Cloud segment. You can segment based on the loyalty program members or contacts in your org in Data Cloud. Admins can decide how loyalty program process rules and the Promotion Eligibility component verify a member’s Data Cloud segment before processing transactions and categorizing promotions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note When identifying the segments a member belongs to, only those segments are considered where the last publish status for activation is "Success" and the last publish date is closest to the segment's last processed date. Rules and the Promotion Eligibility component can't verify whether members belong to a promotion's associated segment when the segment is being refreshed.

- **[Ways to Verify a Member's Segments](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_ways.htm&release=264.0.0&type=5)**  
    Based on your company's requirements, choose how loyalty process rules and the Promotion Eligibility component verify a member's Data Cloud segments. By default, the system uses Query API for Multiple Data Spaces.
- **[Enable Verification of Member Segments](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_setting.htm&release=264.0.0&type=5)**  
    After you complete the prerequisites to verify members segments, turn on the setting that automatically verifies members' segments for loyalty process rules and the Promotion Eligibility component.