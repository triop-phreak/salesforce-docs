---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50f4fd2f034647dd407e805b33fd3ec7827681e2f0c769a99bd3c556528ea920
title: Strengthen Data Monitoring by Using the New Event Management Trigger Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_event_management_new_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_new_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7bc5fe568435ab69a370431a6175275b9e64613b1e842bff4901aaee7e87912
description: Keep data consistent, accurate, and audit-ready by using the new trigger handlers. Ensure that utilization limits remain in sync with changes in Managed Event or Managed Event Participant records. Stay compliant by blocking or flagging record updates that bypass monetary caps. Make sure that event data stays current by automatically refreshing expense buckets when estimated expenses or participant allocations change.
products:
  - Cross Cloud
release: "264"
---
# Strengthen Data Monitoring by Using the New Event Management Trigger Handlers

Keep data consistent, accurate, and audit-ready by using the new trigger handlers. Ensure that utilization limits remain in sync with changes in Managed Event or Managed Event Participant records. Stay compliant by blocking or flagging record updates that bypass monetary caps. Make sure that event data stays current by automatically refreshing expense buckets when estimated expenses or participant allocations change.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**How:** Activate the following trigger handlers via the Admin Console's Trigger Handler Administration tile.

- EstExpensePtcpAllocMonetaryCapsHandler
- EstimatedExpenseMonetaryCapsHandler
- EstimatedExpPtcpAllocImmutabilityHandler
- ExpenseParticipantImmutabilityHandler
- MngEventParticipantImmutabilityHandler
- MngEventAcctUtilLmtsHandler
- MngEventPartAcctUtilLmtsHandler

#### See Also

- [_Salesforce Help_: Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&language=en_US)
- [_Salesforce Help_: Monetary Cap](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&type=5&language=en_US)
- [_Salesforce Help_: Account Utilization Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_account_utilization_limits.htm&language=en_US)