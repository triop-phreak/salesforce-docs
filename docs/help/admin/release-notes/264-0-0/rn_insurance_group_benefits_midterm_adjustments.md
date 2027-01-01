---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f12d3d58cf891d9e1637a8aec36ca35de8b91d1f3011bb710f9ecd4740116e3c
title: Adjust Group Insurance Contracts Midterm as Customer Needs and Regulations Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_midterm_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_midterm_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7b3e9de35f34f3999a61ddd1e021ebb85eee8dfc1cfd964a749938c2805c9c
description: When customers request midterm changes, such as adding coverage or extending dependent eligibility, your reps can create an endorsement quote from a group insurance contract. For carrier rate adjustments or regulatory tax changes, they can include the revised terms and the date they take effect in the quote. After repricing the quote, they can finalize it to create the next contract version while preserving the earlier contract terms for compliance and audits.
products:
  - Cross Cloud
release: "264"
---
# Adjust Group Insurance Contracts Midterm as Customer Needs and Regulations Change

When customers request midterm changes, such as adding coverage or extending dependent eligibility, your reps can create an endorsement quote from a group insurance contract. For carrier rate adjustments or regulatory tax changes, they can include the revised terms and the date they take effect in the quote. After repricing the quote, they can finalize it to create the next contract version while preserving the earlier contract terms for compliance and audits.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How**: Use the Generate Quote from Insurance Contract API or set up a screen flow that invokes the Create Quote from Insurance Contract invocable action to generate an endorsement quote. Stage the amended terms and reprice the quote. Use the Endorse Contract API or set up a screen flow that invokes the Endorse Contract invocable action to finalize the quote and create the next contract version.