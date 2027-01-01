---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efc5b55b4671986507a1f1852e660e64544ed80257898a8fb439e2b5f5234a5a
title: Participant Recruitment Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_participant_recruitment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_recruitment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5f594237dce8ae79b47b2c450bce47c6b4643cc476c0558bf0c5a9afffb61c3
description: Plan and prepare for the recruitment process of event participants. Find out more about how participant search works for each attendee type. Configure related lists for attendees, experts, colleagues, write-ins, and non-profiled attendees.
products:
  - Life Sciences
release: "264"
---
# Participant Recruitment Setup

Plan and prepare for the recruitment process of event participants. Find out more about how participant search works for each attendee type. Configure related lists for attendees, experts, colleagues, write-ins, and non-profiled attendees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The related list you configure is only applied to the Attendee tab of the Managed Event record page. It uses internal checks to verify access to fields specific to the Event Management data model.

## Considerations for Recruitment

When the current user creates a Managed Event record, the system automatically adds the current user as an organizer, and creates a related Managed Event Participant record.

When the current user creates a Managed Event record and adds another user as the primary owner of a managed event, the system automatically adds the current user as the coordinator and the other user as the organizer, and creates two Managed Event Participant records.

When the current user creates a Managed Event record and adds their manager as the primary owner of a managed event, the system automatically adds the current user as the coordinator and the other user as the approver, and creates two Managed Event Participant records.

## Prerequisites

- Create territories. See [Set Up Sales Territories for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.") in Get Your Org Ready for the Customer Engagement Managed Package.
- Set up [Account Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&release=264.0.0&type=5 "Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.").
- Search for [accounts and align accounts with the territories](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_outside_territory.htm&release=264.0.0&type=5 "Locate accounts in Salesforce outside your territory using account-related keywords. Expand the search outside Salesforce to include accounts from external sources such as an MDM or IQVIA OneKey database.").
- To use advanced search criteria, set up [search before create](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_search_before_account_creation.htm&release=264.0.0&type=5 "Enable advanced search (a search-before-create step) for accounts, and configure the search criteria and results shown on the Advanced Search page.").
- [Create accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_create_account.htm&release=264.0.0&type=5 "Maintain an accurate and up-to-date collection of various accounts by creating an account for new customers. Add information related to the account that enables further communication with the account owner. You can also add affiliation and specialty records for the account.") to represent the healthcare professionals and healthcare organizations you want to add as participants.
- Create picklist values in the Managed Event Participant’s Participant Type field to represent attendees, colleagues, experts, write-ins, and non-profiled attendees.
- In the org-level Admin Console settings for Event Management, select the default role for each participant type in Default Role for Attendee, Default Role for Expert, Default Role for Write-In Attendee, Default Role for Non-Profiled Attendee.
- Make sure you create Event Management Participant Role records, Event Management Participant Type records, and Event Management Participant Type Role Mapping records for each participant type, for a specific managed event type.
- [Create record types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US) for Managed Event Participants.
- [Create participant type mappings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_type_mappings.htm&release=264.0.0&type=5 "Autopopulate fields in the Managed Event Participant record when you add a participant to an event, based on the Managed Event Participant record type you specify in the custom related list for event participants. The system derives the values from the event management participant type that the record type is mapped to, and updates the Record Type, Event Management Participant Type, Event Management Participant Role, and Event Management Participant Type Role Mapping fields in the Managed Event Participant record.") for each participant type.
- As a prerequisite for the participant recruitment setup, create a Lightning record page for Managed Events and add an Attendee tab.

## Managed Event Participants

Users can also create Managed Event Participant records directly, either from the App Launcher or the Managed Event record page's standard related list. On the Managed Event Participant record, users select the participant's type and role. Based on the user's selection, the system fetches the active Event Management Participant Type Role Mapping records that are applicable for the managed event type, and stamps it on to the Managed Event Participant record.

As a prerequisite for this advanced selection option to be visible in the Managed Event Participant record, make sure you turn on the Display Type and Role in Participant Records toggle in the Life Sciences for Customer Engagement Setup's Configure Event Management for Customer Engagement section.

When the Display Type and Role in Participant Records toggle is on, the Managed Event Participant record's Event Management Participant Type Role Mapping field shows its type-role combination, such as Expert - Speaker, instead of the mapping record's name. This display is available only on the desktop site. In the Life Sciences Cloud mobile app on iPad, the field always shows the mapping record's name.

When the Display Type and Role in Participant Records toggle is on

- Web: The field shows the mapping's type and role, such as Expert - Speaker, instead of the mapping record's name.
- iPad: The field shows the mapping record's name, such as Expert.

When the Display Type and Role in Participant Records toggle is off

The value matches the name of the corresponding Event Management Participant Type Role Mapping record.

- **[Attendee Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_attendee_search_configurations.htm&release=264.0.0&type=5)**  
    Learn about the configurations that control the display, filtering, and advanced search options in Attendee Search. Then, configure the Attendee section related list on the Managed Event's record page.
- **[Colleague Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_colleague_participant.htm&release=264.0.0&type=5)**  
    Simplify colleague participant implementation by setting up configurations and related lists that streamline the colleague search. You can only add colleagues who are managed event participants where the participant is a user.
- **[Expert Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_expert_participant_setup.htm&release=264.0.0&type=5)**  
    Configure expert search and eligibility validation to ensure only qualified, compliant experts are added to an event, including training checks, attendance history conflicts, and account access verification.
- **[Write-In Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_write_in_participant.htm&release=264.0.0&type=5)**  
    Help users capture attendance of write-in participants who join the event in an ad hoc manner. Event Management helps users convert write-ins to attendees or non-profiled attendees based on the linked record type and reconciliation status.
- **[Non-Profiled Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_non_profiled_participant.htm&release=264.0.0&type=5)**  
    Complete the prerequisites for adding non-profiled participants. Create the participant values that correspond to non-profiled attendees and configure the related list settings.