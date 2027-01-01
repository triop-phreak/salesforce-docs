---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6d6980207add6ab685959b6597f04b97a3f8ed316bea1882da8fc9aa252ba14
title: Transition Criteria for Regulation Record Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_regulation_version_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_version_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680f88ced44ccc5bd460f55f2a6711c4a919bd7eba178360fe6a2cec7d8f8485
description: Learn about the scenarios and rules governing the status transition of Regulation Version and Regulation Clause Version records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Transition Criteria for Regulation Record Status

Learn about the scenarios and rules governing the status transition of Regulation Version and Regulation Clause Version records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

[Turn on the Regulation and Policy Status Transition and Validation Criteria](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_policies_transition_validations.htm&release=264.0.0&type=5 "Enforce the status transition criteria and validation requirements for regulation and policy records.") setting to enforce the status transition criteria and validation requirements for regulation and policy records.

Considerations

When the setting is turned on, only valid transitions occur.

When the setting is off, all status transitions are valid,without conditions.

Transition and validation criteria applies to individual record updates and bulk updates.

If a regulation version has two or more published regulation clause versions, each published regulation clause version must be associated with a unique regulation clause record.

For example, when the setting is on:

- You can update the status of a published regulation version to draft.
- You can't update the status of a draft regulation version to active.
- You can update a draft regulation version to published only when all associated regulation clause versions are published or active

## Regulation Version Transition and Validation Criteria

    
| From Status | To Status | Setting On: Valid Transition | Condition: All associated clause versions must be Published or Active | Condition: All associated clause versions must be Active |
| --- | --- | --- | --- | --- |
| Draft | Published | Yes | Yes | Not Applicable |
| Draft | Active | No | Not Applicable | Not Applicable |
| Draft | Retired | No | Not Applicable | Not Applicable |
| Published | Draft | Yes | Not Applicable | Not Applicable |
| Published | Active | Yes | Not Applicable | Yes |
| Published | Retired | Yes | Not Applicable | Not Applicable |
| Active | Draft | No | Not Applicable | Not Applicable |
| Active | Published | No | Not Applicable | Not Applicable |
| Active | Retired | Yes | Not Applicable | Not Applicable |
| Retired | Draft | No | Not Applicable | Not Applicable |
| Retired | Published | No | Not Applicable | Not Applicable |
| Retired | Active | No | Not Applicable | Not Applicable |

## Regulation Clause Version Transition and Validation Criteria

   
| From Status | To Status | Setting On: Valid Transition | Condition: All associated Regulation versions must NOT be Published or Active |
| --- | --- | --- | --- |
| Draft | Published | Yes | Not Applicable |
| Draft | Active | No | Not Applicable |
| Draft | Retired | No | Not Applicable |
| Published | Draft | Yes | Not Applicable |
| Published | Active | Yes | Not Applicable |
| Published | Retired | Yes | Yes |
| Active | Draft | No | Not Applicable |
| Active | Published | No | Not Applicable |
| Active | Retired | Yes | Yes |
| Retired | Draft | No | Not Applicable |
| Retired | Published | No | Not Applicable |
| Retired | Active | No | Not Applicable |

#### See Also

- [Turn on Regulation and Policy Status Transition and Validation Criteria](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_policies_transition_validations.htm&release=264.0.0&type=5 "Enforce the status transition criteria and validation requirements for regulation and policy records.")