---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f1ea531d1140ed49bfe959fb47129395b3bd536abdcb826e0f421ff9a3dedc9
title: Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_event_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 611e1e6214278eb9d41b40ce6df49a2ba18f179b5d0b76290fa03540e7a81319
description: Plan participant expenses earlier in the event lifecycle by including projected costs in monetary cap checks. Prevent account overutilization with configurable attendance limits, preserve monetary cap totals after account merges, and use admin-controlled handlers to keep totals up to date.
products:
  - Cross Cloud
release: "264"
---
# Event Management

Plan participant expenses earlier in the event lifecycle by including projected costs in monetary cap checks. Prevent account overutilization with configurable attendance limits, preserve monetary cap totals after account merges, and use admin-controlled handlers to keep totals up to date.

- **[Streamline Expense Management by Using Concur Integration for Events](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_concur_integration.htm&release=264.0.0&type=5)**  
    Eliminate manual reconciliation and duplicate reporting by synchronizing event expenses with eligible Concur expense reports via MuleSoft. Seamless synchronization between the web and the iPad helps maintain data integrity and enables mobile users to make updates even when offline. Keep information current with MuleSoft's two-way synchronization that ensures that reports created in Concur sync to Life Sciences Cloud and vice versa.
- **[Support Faster Managed Event Record Creation with Fewer Clicks](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_event_type_mappings.htm&release=264.0.0&type=5)**  
    Automatically classify a managed event based on its record type, instead of entering the same information twice. Use event type mappings to support more reliable reporting and eliminate data mismatches and inconsistencies in downstream workflows.
- **[Streamline the Managed Event Participant Creation Process](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_participant_type_mappings.htm&release=264.0.0&type=5)**  
    Extend participant type assignments beyond the standard participant types to any Managed Event Participant record type of your choice. Specify a record type once instead of re-entering participant type and role details across multiple steps. Create records faster and with fewer errors by automatically populating the Event Management Participant Type, Event Management Participant Role, and the Event Management Participant Type Role Mapping fields in the Managed Event Participant records.
- **[Gain Insights into Projected Costs by Using Monetary Caps](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_estimated_monetary_caps.htm&release=264.0.0&type=5)**  
    Improve spend governance by allocating estimated expenses to individual participants before incurring the actual costs for an event. Support compliance controls by checking monetary caps while adding an account to an event. Make more informed decisions with instant alerts for limit breaches, and provide transparency by flagging overages and discrepancies.
- **[Stay Compliant by Limiting the Number of Events Each Account Can Attend](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_utilization_limits.htm&release=264.0.0&type=5)**  
    Spend less time checking event attendance counts before adding participants to an event. Get real-time warnings and blocks while adding attendees who exceed their limit. Log discrepancies automatically for audit and reporting purposes. Quickly assess utilization counts by processing accounts in bulk with the new Recalculate Account Utilization Count batch job.
- **[Extend Account Merge to Include Estimated Expense Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_extend_account_merge_estimated_expenses.htm&release=264.0.0&type=5)**  
    Streamline event planning by using Account Merge to combine duplicate records and related expense types, including estimated and committed expenses. Previously, you could use Account Merge to calculate only actual expenses.
- **[Strengthen Data Monitoring by Using the New Event Management Trigger Handlers](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management_new_trigger_handlers.htm&release=264.0.0&type=5)**  
    Keep data consistent, accurate, and audit-ready by using the new trigger handlers. Ensure that utilization limits remain in sync with changes in Managed Event or Managed Event Participant records. Stay compliant by blocking or flagging record updates that bypass monetary caps. Make sure that event data stays current by automatically refreshing expense buckets when estimated expenses or participant allocations change.