---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b86bf4dd9611485bed532f5ce58aa8f11b260440691b1d5e6869c5c066fe52
title: Configure Field Behavior for More Efficient Record Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_srvcs_inc_mgmt_config_field_behavior_for_rec_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_inc_mgmt_config_field_behavior_for_rec_creation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a362d5f48fc08a2b28207fd44ef3ba8ef727dbf9232c30bbc1ebb4b3b7ee84b
description: Control how fields populate and display when creating related records for Incident-to-Problem, Incident-to-Change, Problem-to-Change, and Change-to-Problem relationships. Map both standard and custom fields to autofill data, or specify additional fields for manual input during the creation process. Required fields continue to display even if mappings are removed, ensuring data integrity.
products:
  - Cross Cloud
release: "262"
---
# Configure Field Behavior for More Efficient Record Creation

Control how fields populate and display when creating related records for Incident-to-Problem, Incident-to-Change, Problem-to-Change, and Change-to-Problem relationships. Map both standard and custom fields to autofill data, or specify additional fields for manual input during the creation process. Required fields continue to display even if mappings are removed, ensuring data integrity.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service.

**Why:** Previously, field behavior for related record creation was fixed and driven by predefined logic, with limited ability to customize mappings or include additional fields. This restricted flexibility and required users to update records after creation to capture missing information.

**How:** From Setup, in the Quick Find box, enter Quick Setup, and then select **Quick Setup**. On the IT Service Configuration page, click **Edit** next to **Configure record creation fields for autofill and input**.