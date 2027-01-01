---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 432a80ac165d45eca06cc47750307317ffa1b017e96e3025546704c251693b02
title: Describe a Member Mid-Term Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_describe_member_mta_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_describe_member_mta_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 130f759a4895b7fe9b2c9f06a4fc6dd12f44e436254226baaf9fdbc21f42cb61
description: A Member MTA census describes the changes required to update active member policies during the current contract term.
products:
  - Insurance
release: "264"
---
# Describe a Member Mid-Term Change

A Member MTA census describes the changes required to update active member policies during the current contract term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

A Member Mid-Term Adjustment (MTA) census starts with the current member and policy information and adds the event and plan details needed to represent the requested change.

The census separates the change into member-level event information and plan-level configuration. Event Type identifies the type of mid-term change, Event Effective Date identifies when the change takes effect, and Event Action identifies an applicable member or dependent action. Plan fields identify the plan and coverage configuration that should result from the change.

## Understand Event Type

Event Type identifies the type of policy change.

 
| Event Type | Use for |
| --- | --- |
| New Hire | Add a new employee and the applicable family coverage during the current contract term. |
| Endorsement | Change an existing member policy, such as adding a dependent or changing a plan or coverage. |
| Termination | End coverage when a member leaves the group. |

Globex Inc. uses Endorsement for Anita Sharma because she gets married and needs to add her spouse. It uses Termination for Michael Peterson because he leaves the organization.

## Understand Event Effective Date

Event Effective Date identifies when the mid-term change takes effect. Members in the same MTA census can have different effective dates. For example, a single census can contain Anita’s endorsement and Michael’s termination even though their changes take effect on different dates.

If a family needs multiple endorsements on different dates across product categories, perform the operations one at a time, in the order of the timeline of changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Out-of-sequence endorsement isn’t supported as part of a member mid-term adjustment.

For Globex Inc.:

- Anita Sharma’s endorsement takes effect March 15, 2027.
- Michael Peterson’s termination takes effect April 1, 2027.

Anita’s original policy remains effective through March 14, and the endorsed version starts March 15. Michael’s policy is canceled effective April 1, with applicable premiums, taxes, and fees prorated through March 31.

## Understand Event Action

Event Action identifies a member-level action when a member or dependent is added, updated, or removed.

When Anita’s spouse, Suraj Sharma, is added to her policy, Suraj’s Event Action is Add. The census also includes Suraj’s member details and plan configuration.

A member termination uses an Event Type of Termination and an Event Effective Date. The termination doesn’t use Event Action to end the member’s coverage.

## Specify Plan and Coverage Values

The applicable plan field identifies the plan action and, when needed, the coverage configuration for that plan. Use the action prefix followed by the plan name and applicable coverage values.

This value updates the Dental Platinum plan with the specified coverage set:

```
Update>Dental Platinum|Orthodontia|Implants
```

This value removes the Dental Platinum plan with the specified coverage information:

```
Remove>Dental Platinum|Orthodontia
```

Other examples include:

```
Update>Medical Basic
```

```
Remove>Medical Silver
```

For an existing plan, the submitted coverage set represents the desired configuration after the change. Unlisted non-mandatory coverages are removed, while mandatory coverages remain.

## Example: Update Coverage for Globex Inc. Members

Globex Inc. uses one MTA census to process changes for Anita Sharma and Michael Peterson.

Anita gets married and needs to add her spouse, Suraj Sharma, to her existing coverage. Anita’s record uses Endorsement with an effective date of March 15, 2027. Suraj is added as a dependent with Event Action set to Add.

Suraj’s census data uses Override Plans and Attributes, which allows a configuration that differs from the standard group-class configuration. Suraj receives Dental Platinum with Extended Care, doesn’t receive Implants, and doesn’t enroll in the Medical plan.

Michael Peterson’s record uses Termination with an effective date of April 1, 2027. His active policies are canceled from that date, and the applicable premiums, taxes, and fees are prorated through March 31.

One MTA census can therefore contain different event types, different effective dates, member or dependent actions, and different plan and coverage configurations for the affected members.

#### See Also

- [Understand Valid and Invalid Combinations in a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_valid_invalid_mta_combinations.htm&release=264.0.0&type=5 "Make sure the event type, event action, and plan values in a Member MTA census are consistent so that the adjustment processes without errors.")
- [Generate a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_generate_member_mta_census.htm&release=264.0.0&type=5 "Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change.")