---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c155c462417e6b5afeb56150efe3d253685f4d66fb069e732a56af27ca96d5
title: Considerations for Using Agentforce Qualification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/considerations_for_agentforce_qualification.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.considerations_for_agentforce_qualification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ff71d8b48125134b72777145e96f7e00d9bd869b1cc4220b11d8e5f7217864
description: Keep in mind some considerations when using Agentforce Qualification.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Considerations for Using Agentforce Qualification

Keep in mind some considerations when using Agentforce Qualification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Einstein for Sales.</td></tr></tbody></table>

- Qualification is available for Lead, Contacts, and Person Account record.
- Ratings like ‘Cold’, ‘Warm’, and ‘Hot’ are used by default.
- Tasks are assigned to sellers only when a lead is determined to be 'Hot'.
- On the record, required fields are limited to 5.
- Qualification is based on either an email conversation or a web conversation, but not both.
- The execution of the Qualification Summary action is not available in the preview mode in Agentforce Builder and Guided Config. You can execute this action in the preview mode in prompt builder.
- Once turned on, Qualification can be disabled at any time.