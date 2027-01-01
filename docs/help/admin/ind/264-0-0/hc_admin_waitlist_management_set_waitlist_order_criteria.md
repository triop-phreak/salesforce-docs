---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fdadbd51044dab330f5c8f017de24c7bec25f2d4d2f9657d061b268a57aa9c6
title: Set Custom Criteria to Prioritize Participants on a Patient Waitlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_set_waitlist_order_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_set_waitlist_order_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a9a424ac0ca57fc3d88438c16cdbb3fb81916410beb5af5556abe2d7b7fb0ee
description: The created date of waitlist participant records determines the order of patients on a waitlist. Create your own ordering logic to incorporate factors such as priority into the patient order.
products:
  - Health
release: "264"
---
# Set Custom Criteria to Prioritize Participants on a Patient Waitlist

The created date of waitlist participant records determines the order of patients on a waitlist. Create your own ordering logic to incorporate factors such as priority into the patient order.

For example, create a custom Priority field in the Waitlist Participant object, and then create a custom formula field that takes both Priority and Date Created into account when determining waitlist participant order on a waitlist.

In the Start Waitlist Management flow, open the Get Waitlist Participant action, turn on Sort By Column Name, and select the formula field you created.