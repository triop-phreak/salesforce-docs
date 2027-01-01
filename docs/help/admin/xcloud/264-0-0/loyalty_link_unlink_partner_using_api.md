---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a9440d31fd472abe5481c4a4ff5bdeb61233516694a594f2cec978f4650510
title: Link and Unlink Partners by Using APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_link_unlink_partner_using_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_link_unlink_partner_using_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a23f71e58d6ea3d76f4a73188208fe1be3a22405955be9663fd2a8fbf7712bff
description: A loyalty program member or a customer service representative can link and unlink partners. The partner linking process begins when a customer initiates a linkage from either a partner app or the loyalty ecosystem.
products:
  - Loyalty Management
release: "264"
---
# Link and Unlink Partners by Using APIs

A loyalty program member or a customer service representative can link and unlink partners. The partner linking process begins when a customer initiates a linkage from either a partner app or the loyalty ecosystem.

Depending on the starting point, the user is authenticated and authorized via the respective platform before the system calls the Link Program Member Partner connect API. This API call utilizes specific inputs, including the loyalty program ID, member ID, partner ID, and an external reference number, to process the request. Finally, Salesforce creates a new linkage record and sets the status to Active, enabling seamless cross-program rewards. For more information see [Link Program Member Partner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_link_program_member_partner.htm).

The partner unlinking process initiates when a customer requests to disconnect their accounts. This request triggers a call to the Unlink Program Member Partner connect API, terminates the connection between the loyalty program and the partner. The system automatically marks the linkage status as Inactive to stop cross-program benefits and updates the unlink date to maintain an accurate historical audit trail. For more information, see [Unlink Program Member Partner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_unlink_program_member_partner.htm).

The Link Member and Partner and Unlink Member and Partner connect APIs support custom parameters. You can add custom fields to the Loyalty Program Member Linked Partner object and those fields will be available to use in the Get Member Partner Linkage Status rule action. For more information on the data model of partner linking, see [Loyalty Program Member Linked Partner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypgmmbrlinkedptnr.htm).