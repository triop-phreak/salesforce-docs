---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56446f1114c85a0a9ed9df1da9164793837951ecb8c15c8389c225b24999dc7c
title: Allocate Financial Targets to Accounts in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_spm_tp_accnttargets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spm_tp_accnttargets.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6794e9acc883ccaf15539626a67004dba59539be128c1195411016c08b4b3c2b
description: Distribute top-down financial targets directly to accounts within Territory Planning. You can split targets evenly, weight them based on criteria like annual revenue, or distribute by defined segments. To ensure realistic planning, the allocation logic respects existing bottom-up targets set by the field. This alignment simplifies the transition from territory design to quota planning.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Allocate Financial Targets to Accounts in Territory Planning

Distribute top-down financial targets directly to accounts within Territory Planning. You can split targets evenly, weight them based on criteria like annual revenue, or distribute by defined segments. To ensure realistic planning, the allocation logic respects existing bottom-up targets set by the field. This alignment simplifies the transition from territory design to quota planning.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions with Web Services API enabled.

**How:** Configure a goal within an alignment connected to a segment data source to enable allocation options. Use an allocation formula to distribute targets using even, weighted, or bucketed methods, while automatically subtracting any existing bottom-up targets from the total. You can also import overrides or publish targets to use them in downstream quota planning.