---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfaebde62f3c303b031e3d0d52971de32c196adb9c413a6818737e63fdac5d32
title: Transition Criteria for Compliance Policy Record Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_policy_version_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_version_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea67e4f9dfb1da36e7cbaaac26db180283c4e119096ef18f5a8fb5fb74043e0
description: Learn about the scenarios and rules governing the status transition of Compliance Policy Version and Compliance Policy Clause Version records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Transition Criteria for Compliance Policy Record Status

Learn about the scenarios and rules governing the status transition of Compliance Policy Version and Compliance Policy Clause Version records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

[Turn on the Regulation and Policy Status Transition and Validation Criteria](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_policies_transition_validations.htm&release=264.0.0&type=5 "Enforce the status transition criteria and validation requirements for regulation and policy records.") setting to enforce the status transition criteria and validation requirements for regulation and policy records.

Considerations

When the setting is turned on, only valid transitions occur.

When the setting is off, all status transitions are valid, without conditions.

Transition and validation criteria applies to individual record updates and bulk updates.

If compliance policy version has two or more published compliance policy clause versions, each published compliance policy clause version must be associated with a unique compliance policy clause record.

For example, when the setting is on:

- You can update the status of a draft compliance policy version to review.
- You can't update the status of a pending approval compliance policy version to draft.
- You can update a pending approval compliance policy version to published only when all associated compliance policy clause versions are published or active

## Compliance Policy Version Transition and Validation Criteria

    
| From Status | To Status | Setting On: Valid Transition | Condition: All associated clause versions must be Published or Active | Condition: All associated clause versions must be Active |
| --- | --- | --- | --- | --- |
| Draft | Review | Yes | Not Applicable | Not Applicable |
| Draft | Pending Approval | No | Not Applicable | Not Applicable |
| Draft | Published | No | Not Applicable | Not Applicable |
| Draft | Active | No | Not Applicable | Not Applicable |
| Draft | Retired | No | Not Applicable | Not Applicable |
| Review | Draft | No | Not Applicable | Not Applicable |
| Review | Pending Approval | Yes | Not Applicable | Not Applicable |
| Review | Published | Yes | Yes | Not Applicable |
| Review | Active | No | Not Applicable | Not Applicable |
| Review | Retired | No | Not Applicable | Not Applicable |
| Pending Approval | Draft | No | Not Applicable | Not Applicable |
| Pending Approval | Review | Yes | Not Applicable | Not Applicable |
| Pending Approval | Published | Yes | Yes | Not Applicable |
| Pending Approval | Active | No | Not Applicable | Not Applicable |
| Pending Approval | Retired | No | Not Applicable | Not Applicable |
| Published | Draft | No | Not Applicable | Not Applicable |
| Published | Review | No | Not Applicable | Not Applicable |
| Published | Pending Approval | No | Not Applicable | Not Applicable |
| Published | Active | Yes | Not Applicable | Yes |
| Published | Retired | No | Not Applicable | Not Applicable |
| Active | Draft | No | Not Applicable | Not Applicable |
| Active | Review | No | Not Applicable | Not Applicable |
| Active | Pending Approval | No | Not Applicable | Not Applicable |
| Active | Published | No | Not Applicable | Not Applicable |
| Active | Retired | Yes | Not Applicable | Not Applicable |
| Retired | Draft | No | Not Applicable | Not Applicable |
| Retired | Review | No | Not Applicable | Not Applicable |
| Retired | Pending Approval | No | Not Applicable | Not Applicable |
| Retired | Published | No | Not Applicable | Not Applicable |
| Retired | Active | No | Not Applicable | Not Applicable |

## Compliance Policy Clause Version Transition and Validation Criteria

   
| From Status | To Status | Setting On: Valid Transition | Condition: All associated Policy versions must NOT be Published or Active |
| --- | --- | --- | --- |
| Draft | Review | Yes | Not Applicable |
| Draft | Pending Approval | No | Not Applicable |
| Draft | Published | No | Not Applicable |
| Draft | Active | No | Not Applicable |
| Draft | Retired | No | Not Applicable |
| Review | Draft | No | Not Applicable |
| Review | Pending Approval | Yes | Not Applicable |
| Review | Published | Yes | Not Applicable |
| Review | Active | No | Not Applicable |
| Review | Retired | No | Not Applicable |
| Pending Approval | Draft | No | Not Applicable |
| Pending Approval | Review | Yes | Not Applicable |
| Pending Approval | Published | Yes | Not Applicable |
| Pending Approval | Active | No | Not Applicable |
| Pending Approval | Retired | No | Not Applicable |
| Published | Draft | No | Not Applicable |
| Published | Review | No | Not Applicable |
| Published | Pending Approval | No | Not Applicable |
| Published | Active | Yes | Not Applicable |
| Published | Retired | No | Not Applicable |
| Active | Draft | No | Not Applicable |
| Active | Review | No | Not Applicable |
| Active | Pending Approval | No | Not Applicable |
| Active | Published | No | Not Applicable |
| Active | Retired | Yes | Yes |
| Retired | Draft | No | Not Applicable |
| Retired | Review | No | Not Applicable |
| Retired | Pending Approval | No | Not Applicable |
| Retired | Published | No | Not Applicable |
| Retired | Active | No | Not Applicable |

#### See Also

- [Turn on Regulation and Policy Status Transition and Validation Criteria](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_policies_transition_validations.htm&release=264.0.0&type=5 "Enforce the status transition criteria and validation requirements for regulation and policy records.")