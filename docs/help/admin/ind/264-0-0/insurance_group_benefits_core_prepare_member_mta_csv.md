---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f680c60292da1f7fd1e0cbd7b00ffcf1d7034b1164e31393f977a0357e6b11
title: Prepare the Member MTA CSV
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_prepare_member_mta_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_member_mta_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f37b3b7c665fbc41133c10fc4a37395591f736c0785c7ae9f690a9dd28f5f9
description: Add event details, member information, and the resulting plan and coverage configuration to the generated Member MTA CSV.
products:
  - Insurance
release: "264"
---
# Prepare the Member MTA CSV

Add event details, member information, and the resulting plan and coverage configuration to the generated Member MTA CSV.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- Generate the Member MTA census and download the attached CSV.
- Identify the members and dependents affected by the mid-term changes.
- Confirm the event type and effective date for each change.
- Determine the resulting plan and coverage configuration for each affected member or dependent.

After the current policy data is generated, update the CSV with the event details and the plan and coverage configuration that should result from each member’s change.

1. Open the downloaded census CSV in a spreadsheet or file editor. The CSV contains the selected members, their dependents, and their current policy and plan information.
2. Add the Event Type, Event Effective Date, and Event Action columns to the CSV if they aren’t already present.
3. Enter the event information for each affected member.
    1. Use Endorsement for a change to an existing member or family, such as adding a dependent or changing coverage.
    2. Use Termination for a member whose coverage ends because they leave the organization.
    3. Use New Hire when adding a new employee during the current contract term.
4. Enter the effective date in Event Effective Date. Members in the same CSV can have different effective dates.
5. Update Event Action when a member or dependent is added or removed.
6. Update the applicable plan fields when the member’s plan or coverage configuration changes. For an existing plan, the plan value describes the configuration that should apply after the adjustment. The submitted coverage set represents the resulting configuration for that plan.
7. For a new member or dependent, add the required member information and the applicable plan and coverage configuration. When the dependent needs benefits beyond the default group class configuration, include the appropriate Override Type Configuration and plan information.
8. Save the CSV.

The MTA CSV contains fields such as:

 
| CSV field | Description |
| --- | --- |
| First Name | Member’s first name. |
| Last Name | Member’s last name. |
| Account ID | Account associated with the member and policy. |
| Association with Primary Member | Member’s association with the primary member. |
| Group Class | Member’s group class. |
| Event Effective Date | Effective date of the mid-term change. |
| Event Type | Type of mid-term change. |
| Event Action | Member or dependent action, when applicable. |
| SmokerStatus | Member’s smoker status. |
| Email | Member’s email address. |
| Gender | Member’s gender. |
| Birthdate | Member’s date of birth. |
| Medical | Medical plan and applicable plan configuration. |
| Dental | Dental plan and applicable plan configuration. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., Anita’s row identifies an Endorsement effective March 15, 2027, while Michael’s row identifies a Termination effective April 1, 2027. Suraj’s dependent row identifies his association with Anita as the primary member and the Dental configuration that should result from the marriage event.