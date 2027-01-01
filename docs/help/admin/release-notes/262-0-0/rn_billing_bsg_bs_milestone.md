---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55bb5cc109162cb35c6090a038ff740eeb16c52bf46b792ef7b287bd956ed70f
title: Billing Schedules and Billing Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_bsg_bs_milestone.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_bsg_bs_milestone.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1debef7a7d96c720e9645dbc785804b767a8305aa691c9a6d64daec8cba20e19
description: Maintain accurate billing for cancellations on future-dated assets, and for amendments on milestone-billing products and assets. Update billing cycle of new sale order or quote from higher to lower billing frequency.
products:
  - Cross Cloud
release: "262"
---
# Billing Schedules and Billing Milestones

Maintain accurate billing for cancellations on future-dated assets, and for amendments on milestone-billing products and assets. Update billing cycle of new sale order or quote from higher to lower billing frequency.

- **[Align Billing with Cancellations on Future-Dated Orders and Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_arc_before_fdo.htm&release=262.0.0&type=5)**  
    Get accurate billing schedules for quotes and orders that are canceled before a scheduled future-dated order or quote starts. This enhancement is supported on termed and one-time products, and eliminates the need for manual reconciliation.
- **[Support Milestone Plans for Amendments](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_milestone_billing.htm&release=262.0.0&type=5)**  
    Apply milestone plans to amended billing schedules. When you activate an amendment order with a negotiated milestone plan or milestone-enabled billing treatment, Billing links the milestone plan to the updated billing schedules and recalibrates the plan based on the amendment amount and date.
- **[Change from Higher to Lower Billing Frequencies on New Sale Orders and Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_frequency.htm&release=262.0.0&type=5)**  
    Your sales representatives can update the billing frequency on new sale orders and quotes, from longer pricing terms such as semi-annual or annual, to shorter billing cycles such as monthly or quarterly, and vice versa. When the order is activated, Billing automatically generates accurate billing schedules with appropriate billing period amounts based on the updated billing frequency.