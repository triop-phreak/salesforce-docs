---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf05bc761d2de9bd01c92ded93511170ffd3fa45df54542d749f135b84c1ed5
title: Transfer Member Points to Other Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_transfer_points_to_other_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transfer_points_to_other_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71a63c9672f3a632990f0598927137e41011ccbd6ce956ba820c4b03b9d5837
description: To ensure effective use of member points, members can transfer their redeemable points to other members of the loyalty program or to a group they are associated with. Service representatives can help transfer by using the Transfer Points action in a new or existing flow.
products:
  - Loyalty Management
release: "264"
---
# Transfer Member Points to Other Members

To ensure effective use of member points, members can transfer their redeemable points to other members of the loyalty program or to a group they are associated with. Service representatives can help transfer by using the Transfer Points action in a new or existing flow.

Because the expiration dates for the points stay the same after the transfer, the liability of the loyalty program remains unchanged.

When traceability is enabled, keep these considerations in mind when transferring points.

- If a member has pending trace records, you can’t transfer their points.
- When points are transferred:
    - A debit ledger is created for the source member and is processed as a standard debit transaction.
    - The points from the source member are debited in real time.
    - If transferring points creates a pending traceability record, points are credited to the target member only after you run the Map Traceable Points for Redemption Transactions invocable action. To learn more, see [Enable Traceability Settings](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_enable_traceability_settings.htm&release=264.0.0&type=5 "To link redemption transactions directly to source accrual transactions, turn on traceability for redeemable currencies with the fixed-duration expiration, activity-based expiration, or both.") and [Impact of Asynchronous Point Tracing on Loyalty Processes](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_async_processing_considerations.htm&release=264.0.0&type=5 "Based on the data volume and currency-type, turn on asynchronous point tracing. When you turn on asynchronous tracing, pending traceability records are created in real time and processed asynchronously. Review how pending traceability records affect various processes, such as point expiration, redemptions, and transfers.").