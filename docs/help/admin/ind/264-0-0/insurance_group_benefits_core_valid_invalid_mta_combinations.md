---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1e7ddb94db0f7ea36b15f9109a3c0b478013d0a489851c4874331a43422e36b
title: Understand Valid and Invalid Combinations in a Member MTA Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_valid_invalid_mta_combinations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_valid_invalid_mta_combinations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bb73d088e0e906e547c5012d1f8d56620e0c07a91876ad50a23f1bbd64bedad
description: Make sure the event type, event action, and plan values in a Member MTA census are consistent so that the adjustment processes without errors.
products:
  - Insurance
release: "264"
---
# Understand Valid and Invalid Combinations in a Member MTA Census

Make sure the event type, event action, and plan values in a Member MTA census are consistent so that the adjustment processes without errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

When you prepare a Member Mid-Term Adjustment (MTA) census, make sure the **Event Type**, **Event Action**, and plan values are consistent. Unsupported combinations cause validation errors, and some combinations are ignored without processing the policy.

## Event Type and Action Guidelines

   
| Event Type or Scenario | What to Specify | What to Avoid | Processing Outcome |
| --- | --- | --- | --- |
| New Hire | Select the plans the new employee enrolls in. | Don’t specify a member Event Action or use Add, Update, or Remove prefixes in plan values. | Policies are created for the selected plans. If no plans are selected, the member is skipped, similar to opting out. |
| Termination | Specify Event Type and Event Effective Date. | Don’t specify a member Event Action or use plan action prefixes. | All of the member’s policies are canceled as of the effective date. |
| Endorsement: primary member update | Set the primary member’s Event Action to Update when changing their attributes. Use plan action prefixes for plan changes. | Don’t use Add or Remove as the primary member’s Event Action. | The affected policies are updated. |
| Endorsement: dependent change | Specify the dependent’s Event Action as Add, Update, or Remove, as applicable. | Don’t rely on the dependent’s Event Type. The system ignores it. | The applicable dependent changes are processed. |
| Endorsement: insufficient information | Provide the member or plan actions needed to describe the change. | Don’t submit an Endorsement without sufficient change information. | The adjustment is ignored because there isn’t enough information to process it. |

## Examples

**New hire:** Select the plans directly, without an action prefix.

Valid: `Medical Basic|Dental Platinum`

Invalid: `Add>Medical Basic|Add>Dental Platinum`

**Termination:** Specify the event type and effective date without a member event action or plan action prefixes.

Valid: Event Type is Termination, Event Effective Date is April 1, 2027, and Event Action is blank.

**Adding a dependent:** Set Event Action to Add on the dependent record. The dependent’s Event Type isn’t used for processing.

Valid: For the primary member, Event Type is Endorsement and Event Action is Update. For the dependent, Event Action is Add and Plan is Dental Platinum.

**Updating the primary member’s coverage:** Use Update as the plan action prefix when changing coverage.

Valid: `Update>Dental Platinum|Orthodontia|Implants`

## Valid Plan Action Combinations

For endorsements that involve both primary members and dependents, use compatible plan actions.

 
| Primary Member Plan Action | Valid Dependent Plan Actions |
| --- | --- |
| Add | Add or None |
| Update (Coverage) | None, Remove, or Update (Coverage) |
| Update (Root Plan) | None, Remove, or Update (Root Plan) |
| Remove | None or Remove |

 
| Dependent Event Action | Valid Dependent Plan Actions |
| --- | --- |
| Add | None or Add |
| Update | None, Add, Remove, or Update |
| Remove | None or Remove |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note When Update changes the root plan, such as Medical Basic to Medical Silver, the system cancels the existing policy and creates a new policy with a shortened term for the replacement plan. Updating coverage within the same plan doesn’t require replacing the root plan.

These guidelines apply to Member MTA censuses. Event Type, Event Action, and plan action prefixes aren’t valid in enrollment or quote censuses.