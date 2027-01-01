---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f02712f6d1c646d354af137f6d8a8c241c6615962f579c9bfe6ea214bdbc9e4a
title: Meet Tax Compliance by Capturing Tax Identification Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_tax_identification_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_tax_identification_details.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d656cdc8fad22409d3cc9ba501f8ea3ca262fac42c8b708350911171dabd064
description: Meet regional compliance regulations by using tax identifiers and other tax details on the billing account. Send this information automatically to tax engines when using our tax interface to support tax compliance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Meet Tax Compliance by Capturing Tax Identification Details

Meet regional compliance regulations by using tax identifiers and other tax details on the billing account. Send this information automatically to tax engines when using our tax interface to support tax compliance.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To configure tax identification details for your account, you need the Billing Admin or the Billing Operations User permission set.

**How:** Update the Billing Account fields such as tax identification number and tax exemption number. Define dynamic picklist values for tax exemption status and delivery terms to map them correctly to your external tax adapter. During tax calculation, Billing gets tax information from the billing account’s default billing profile.