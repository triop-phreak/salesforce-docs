---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dab0edf6e9c023ab544f8d558f8ba68613a2c72d61e8d2e3ce2807c3c6deba22
title: Mobile and Offline Event Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_mobile_and_offline_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_mobile_and_offline_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77a7df22c4d9d67f2ea45d7420a4cfc6d754c35c1e93a3bd867ab027c881578f
description: Event Management supports mobile and offline execution from within the mobile app, helping field representatives manage sign-in, participants, presentations, and surveys even when connectivity is unavailable.
products:
  - Life Sciences
release: "264"
---
# Mobile and Offline Event Execution

Event Management supports mobile and offline execution from within the mobile app, helping field representatives manage sign-in, participants, presentations, and surveys even when connectivity is unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Event Management supports full mobile and offline execution through the Life Sciences Cloud mobile app, allowing field representatives to manage core event activities, such as attendee sign-ins, write-in additions, presentations, and survey launches, even without a network connection. Actions performed offline are queued locally and synced to Salesforce when connectivity is restored. But, because validations such as attendee quota checks, monetary cap enforcement, and expert eligibility checks require a server connection, any violations detected at sync time result in a Managed Event Participant Discrepancy record rather than a real-time block, and the organizer or admin must resolve these manually. Write-in attendees added offline are reconciled with existing account records after sync and converted to non-profiled attendees if no match is found. Certain actions — including actual expense allocation, workflow stage transitions, email invitations, and calendar event creation — require connectivity and can’t be performed in offline mode.

#### See Also

- [Event Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_execution.htm&release=264.0.0&type=5 "Launch the electronic sign-in sheet on the day of the event to capture attendee signatures and meal preferences.")
- [Attendee Quota](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_attendee_quota.htm&release=264.0.0&type=5 "Manage the scale of an event by implementing participant invitation quotas. Define the number of managed event participants that the user, who is assigned the colleague participant role and the contributor participant type, can add to an event.")
- [Monetary Cap](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&release=264.0.0&type=5 "Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event.")
- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")