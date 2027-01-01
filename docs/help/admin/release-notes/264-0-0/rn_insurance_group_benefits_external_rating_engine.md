---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55c347f37f9e02235387520a960d26532155d52c8d3e21ac2311252e8a00ad52
title: Price Group Benefits Quotes and Policies with an External Rating Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_external_rating_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_external_rating_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ffafe21186d0a11c478c6b9f72f24f9a4f3652fd7872d8ce366abbcfdba0ef
description: Calculate group benefit premiums with a member-level breakdown during quoting and policy lifecycle management by using an external rating engine. Reuse the existing rating engine or configuration in your external systems without rebuilding that logic in Salesforce. After the external rating engine returns the calculated premium, taxes and fees are calculated based on the product surcharge configuration.
products:
  - Cross Cloud
release: "264"
---
# Price Group Benefits Quotes and Policies with an External Rating Engine

Calculate group benefit premiums with a member-level breakdown during quoting and policy lifecycle management by using an external rating engine. Reuse the existing rating engine or configuration in your external systems without rebuilding that logic in Salesforce. After the external rating engine returns the calculated premium, taxes and fees are calculated based on the product surcharge configuration.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Use the external pricing flow on the product to send member and plan information to the external rating engine. Connect it with a named credential. Configure the flow to send member and plan configuration to the external rating engine and return the premiums to the members and their plans.