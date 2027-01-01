---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdaa9e94e24a03cc1cf08c1166fc53b909f9f857edbecf705809855a8dcb6964
title: Get Your Org Ready for Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_get_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0288b4edd45480a145cff9ace3907bfd72840fdb41e7b4465e959a608a11d0be
description: Prepare for smooth implementation by completing the prerequisite tasks to set up your org.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Event Management

Prepare for smooth implementation by completing the prerequisite tasks to set up your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Create users for the following Event Management personas. In the sales rep's Approver Details section, in Manager, add the user who approves the event plan.
    - Event Management admin
    - Sales representative and medical sales representative
- Assign permissions and licenses for Event Management personas. Permission sets provide baseline access. Event participant roles and workflow conditions determine the actions available for a particular event and stage. Configuring a user as an Organizer or Approver doesn't grant additional Salesforce object, field or record access.
    - For the Event Management admin persona
        - Life Science Commercial permission set
        - Life Sciences Core permission set
    - For the sales rep or organizer persona
        - Life Sciences Field Sales Representative permission set
        - Life Sciences Core permission set
- Make sure you have access to create, edit, and delete the following objects:
    - Managed Event
    - Managed Event Participant
    - Managed Event Product
    - Managed Event Resource
    - Managed Event Resource Preference
    - Managed Event Type
    - Managed Event Territory
    - Subject
    - Subject Assignment
    - Subject Product
    - Subject Material Template
    - Party Profile
    - Expert
    - Expert Subject
    - Expense Participant
    - ExpenseType
    - Expense
    - Estimated Expense
    - Event Management Participant Role
    - Event Management Participant Type
    - Event Management Participant Type Role Mapping
- Create [object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for Event Management objects.
    - Select Background or Cache as the Attachment Download Method for the Managed Event object.
- Make sure the following Event Management trigger handlers are active. Learn more about how you [activate trigger handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.") in Agentforce Life Science.
    - AttendeeQuotaCountOfAttendeesHandler
    - ColleagueSurveySharingHandler
    - CreateMngEventPtcpHandler
    - EstExpensePtcpAllocMonetaryCapsHandler
    - EstimatedExpenseHandler
    - EstimatedExpenseMonetaryCapsHandler
    - EstimatedExpPtcpAllocImmutabilityHandler
    - EventMgmtParticipantRoleHandler
    - EventMgmtParticipantTypeHandler
    - EventMgmtPtcpTypeRoleMapHandler
    - ExpenseMonetaryCapsHandler
    - ExpenseParticipantImmutabilityHandler
    - ExpenseParticipantMonetaryCapsHandler
    - ExpertDuplicateValidationHandler
    - ExpertPopulateHealthcareProviderHandler
    - HealthcareProviderExpertHandler
    - LifeSciStageOpCtrlByHandler
    - LifeSciStagePathCtrlByHandler
    - MngEventAcctUtilLmtsHandler
    - MngEventBusinessHoursHandler
    - MngEventComplianceStatementsHandler
    - MngEventDateTimeValidationHandler
    - MngEventMonetaryCapsHandler
    - MngEventPartAcctUtilLmtsHandler
    - MngEventParticipantDuplicateHandler
    - MngEventParticipantExpertRefHandler
    - MngEventParticipantImmutabilityHandler
    - MngEventParticipantInvitedByHandler
    - MngEventParticipantSharingHandler
    - MngEventPartMonetaryCapsHandler
    - MngEventPartTOTValidationHandler
    - MngEventPtcpSetAttendeeQuotaHandler
    - MngEventResourceLocationHandler
    - MngEventResourcePrefLocationHandler
    - MngEventResourceValidationHandler
    - MngEventTerritorySharingHandler
    - MngEvtParticipantFieldPopulationHandler
    - RecalculateExpPtcpOnExpChangeHandler
    - SubjectAssignmentComplianceHandler
    - VisitHolidayValidationHandler
    - VisitTimeOffValidationHandler
    - WriteInToAttendeeHandler
    - WriteInToColleagueHandler2
    - WriteInToExpertHandler
- Create Managed Event record types to represent different types of events, such as rep presentations, speaker meetings, healthcare professional sponsorships, and so on. Make sure you plan workflow coverage for every Managed Event record type that users need. When a workflow is configured for a specific record type, other record types without an applicable workflow can be locked for create, edit, and delete operations. Before you activate record-type workflows, review [Considerations for Life Sciences Workflows](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_considerations.htm&release=264.0.0&type=5 "When you configure a Life Sciences workflow, keep these considerations in mind.").
- Create dynamic picklist values for the following objects' fields. The values serve as an example for your custom picklist values.
    - Managed Event — Status. These values are an example that you can configure, not a list of mandatory statuses or a description of every release's supplied workflow. Use the stored values consistently in record types, workflow stages, actions and scripts. Configure which values count as concluded in the Event Management org-level settings; adding a status value doesn't automatically make it concluded.
        - Draft
        - Pending Approval
        - Approved
        - Completed
        - Canceled
    - Managed Event Type — Category
        - Marketing Speaker Meeting
        - Presentation
        - Engagement & Consultation Meetings
        - Internal Sales & Strategy Meetings
        - Speaker Bureau Training Session
    - Managed Event Type — Subcategory
        - Speaker Meeting
        - Lunch and Learn
        - Expert Training
        - Field Sales Training
        - Grant Review Committee
        - Advisory Boards
        - Sales and Performance Updates
        - Product Demonstration
    - Managed Event Resource — Resource Type
        - Audiovisual Equipment
        - Accommodation
    - Managed Event Resource — Status
        - Nominated
        - Confirmed
    - Managed Event Resource Preference — Status
        - Nominated
        - Confirmed
    - Event Management Participant Type — Type
        - Key Opinion Leader
    - Event Management Participant Role — Role
        - Event Organizer
    - Subject Material Template — Template Type
        - Document
        - Email
        - Presentation
        - Research Material
        - Research Result
    - Expert — Type
        - Speaker
        - Advisor
        - Consultant
        - Strategist
    - Subject — Status
        - Draft
        - Staged
        - Approved
        - Expired
    - Subject — Delivery Mode
        - Virtual
        - In-Person
        - In-Person & Virtual
        - Self-Paced
        - Remote Live
        - Email Summary
        - Presentation
    - User Additional Info — Preferred Country
- Create field sets for the following objects and fields.
    - For Attendees (Account object + Managed Event Participant object)
        
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Attendee display columns | Account | Defines columns in the New Attendees search results window (New Attendees Display Field Set field in the profile-level settings in the Event Management tile). |
        | Attendee search filters | Account | Defines filter fields in the New Attendees window (New Attendees Search Field Set field in the profile-level settings in the Event Management tile). |
        | Attendees related list display | Managed Event Participant | Controls which fields appear in the Attendees related list on the Managed Event record page. |
        | Sign-in sheet attendee display | Managed Event Participant | Defines fields shown in the sign-in sheet (Event Attendee Display Field Set field in the profile-level settings in the Event Management tile). |
    - For Colleagues (User Additional Info object + Managed Event Participant object)
        
          
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Colleague search result columns | User Additional Info | Display columns in the New Colleagues window (Update Colleagues Display Field Set field in the profile-level settings in the Event Management tile). |
        | Colleague search filters | User Additional Info | Filter fields in the New Colleagues window (Add Colleague Modal Search Field Set field in the profile-level settings in the Event Management tile). |
        | Colleagues related list display | Managed Event Participant | Controls which fields appear in the Colleagues related list on the Managed Event record page. |
    - For Experts (Expert object + Managed Event Participant object)
        
          
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Expert display/filter columns | Expert | Filter options and search result columns in the New Experts window (Expert Display Field Set field in the profile-level settings in the Event Management tile). |
        | Expert search fields | Expert | Fields appearing in expert search (Expert Search Field Set field in the profile-level settings in the Event Management tile). |
        | Experts related list display | Managed Event Participant | Controls which fields appear in the Experts related list on the Managed Event record page |
    - For Write-Ins and Non-Profiled Attendees (Managed Event Participant object)
        
          
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Write-In related list display | Managed Event Participant | Controls which fields appear in the Write-Ins related list on the Managed Event record page |
        | Non-Profiled related list display | Managed Event Participant | Controls which fields appear in the Non-Profiled Attendees related list on the Managed Event record page |
    - For Subject Assignment (Subject object)
        
          
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Subject search fields | Subject | Defines fields used for keyword search when assigning subjects (Subject Search Field Set field in the profile-level settings in the Event Management tile). |
        | Subject display/filter fields | Subject | Defines fields for display and filtering in the subject assignment window (Subject Display Field Set field in the profile-level settings in the Event Management tile). |
    - For Expense Types (Expense Type object)
        
          
        | Field Set | Object | Usage |
        | --- | --- | --- |
        | Expense Type search fields | Expense Type | Fields appearing while searching for expenses (Expense Type Search Field Set field in the profile-level settings in the Event Management tile). |
        | Expense Type display/filter fields | Expense Type | Filter options and display columns when adding estimated or actual expenses (Expense Type Display Field Set field in the profile-level settings in the Event Management tile). |

#### See Also

- [Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")
- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)
- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)
- [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US)