---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77e25c6ebf41793a71eec999437be26f59afaa8506f74a0efc004621a9009048
title: Complaint Intake Guided Flows Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_flow_setup_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3046cdd17551508671966b71c64e27385a8e2b85bcb1beff8d2726c7edd82f
description: Review the Omnistudio components that the Complaint Intake guided flows use.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Complaint Intake Guided Flows Components

Review the Omnistudio components that the Complaint Intake guided flows use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

  
| Component | Type | Description |
| --- | --- | --- |
| SPCM/AddAllegation | Omniscript | Lets a user add one or more allegations to a public complaint. Each allegation saves as an assessment record. |
| SPCM/AddComplaintParticipants | Omniscript | Lets a user search for existing participants, or create a participant, and add them as participants on a public complaint. |
| SPCM/ComplaintIntake | Omniscript | The main intake script for logging a new public complaint, typically a call-center or caseworker flow. The Omniscript creates the complaint and can add participants, allegations, and a running-notes summary during intake. |
| SPCM/CreateNewCase | Omniscript | Creates a case from an existing public complaint. The Omniscript also creates the linked Complaint Case record and carries over or adds participants. |
| AddComplaintParticipants | Omnistudio Data Mapper | For each participant that the user selects in the participants component, this Data Mapper creates one `ComplaintParticipant` row linked to the complaint. The row carries the person's ID, their role, and their status. |
| PSSComplaintCreateCaseAndComplaintCase | Omnistudio Data Mapper | This Data Mapper takes what the user entered in the Case Details step, creates the Case, and then creates a `ComplaintCase` that points at both the new Case and the originating Public Complaint. |
| PSSComplaintCreateCaseParticipant | Omnistudio Data Mapper | For each participant in `AddedParticipants`, this Data Mapper creates one `CaseParticipant` row tied to the new case. |
| PSSComplaintCreateCaseParticipantFromPublicComplaint | Omnistudio Data Mapper | Reads the participants the user selected in the Include Participants from Complaint list and creates one `CaseParticipant` per selection, linked to the new Case. |
| PSSComplaintCreateComplaintParticipants | Omnistudio Data Mapper | For each participant that the user picked during intake, it creates a `ComplaintParticipant` row tied to the previously-completed complaint. |
| PSSComplaintCreateInteractionSummary | Omnistudio Data Mapper | Saves what the user typed in Running Notes as the meeting notes on a summary record. Fills the summary title with the complaint's title (the Subject field) and ties the summary to the complaint through `RelatedRecordId`. |
| PSSComplaintCreatePublicComplaint | Omnistudio Data Mapper | Turns the intake form into one complaint record. The record includes the title, priority and status, the reporter's details, whether they want confidentiality, and the incident date, place, and description. |
| PSSComplaintFetchComplaintParticipants | Omnistudio Data Mapper | Queries `ComplaintParticipant` where `PublicComplaintId` equals the value passed in as `complaintId`. For each row, it returns the ID, Participant ID, Name, Role, and Status of the `ComplaintParticipant` record. |
| PSSComplaintGetAccountRecordsForTypeAhead | Omnistudio Data Mapper | Gets the full set of accounts and filters them as the user types. The selected Account's ID is what ends up on the new case as `AccountId`. |
| PSSComplaintGetCaseID | Omnistudio Data Mapper | Looks up the created case record again so the script has its Case ID. |
| PSSComplaintGetComplaintCaseID | Omnistudio Data Mapper | Looks up the new `ComplaintCase` again to get its name. |
| PSSComplaintGetPublicComplaintId | Omnistudio Data Mapper | Queries `PublicComplaint` where ID equals the value passed in as `publicComplaintId` and returns two keys: `publicComplaintName` and `publicComplaintSubject`. |
| PSSComplaintCreateAccountAndContact | Flexcard | Opens a form to create an account or contact record. |
| PSSComplaintParticipants | Flexcard | Lists the participants on a Public Complaint and passes the selected participants to the parent Omniscript. |