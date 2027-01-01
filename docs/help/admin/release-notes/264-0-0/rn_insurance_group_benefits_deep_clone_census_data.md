---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 022a5f11d2fed1df9e05b9fb1b98937961e5d1c5631d813f9d97f06e1b8ccf86
title: Clone Group Census Data to Compare Plan Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_deep_clone_census_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_deep_clone_census_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c30505594dc9d32fec5808e9b7c139d0e3e5408416f64643795528106e6fce2a
description: Clone a group census and its related members, plans, and plan attributes in one asynchronous operation. Review and compare costs across different plan configurations for the same member or group of members before a policy lifecycle operation. Reuse census data across business operations for the same group without uploading the same data again later in the journey. Optionally use reference mapping from quote to contract or contract to quote.
products:
  - Cross Cloud
release: "264"
---
# Clone Group Census Data to Compare Plan Configurations

Clone a group census and its related members, plans, and plan attributes in one asynchronous operation. Review and compare costs across different plan configurations for the same member or group of members before a policy lifecycle operation. Reuse census data across business operations for the same group without uploading the same data again later in the journey. Optionally use reference mapping from quote to contract or contract to quote.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Use the Deep Clone API to clone the census hierarchy. To remap plans on an existing census without cloning, use the Field Mapper API.