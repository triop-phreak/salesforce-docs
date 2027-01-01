---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 024b9d60696c0d590094b3380f0eaef626a8aaa95b688347803eeba12c14d105
title: Data Mask Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d089b48e54e01fe0908d90d0bf16d45e087d9ad80b016b18550404e185b26556
description: When running Data Mask in your sandbox, it’s important to understand how rules and records are handled.
products:
  - Salesforce Platform
release: "264"
---
# Data Mask Considerations

When running Data Mask in your sandbox, it’s important to understand how rules and records are handled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

## Data in Required Fields Is Missing

All required fields must have data for Data Mask to finish running. A field that changes from optional to required can have data missing. The Data Mask is considered complete in this scenario, but it skips incomplete records.

## Bypassing Workflows, Triggers, and Validation Rules

Data Mask bypasses custom workflow rules, triggers, and validation rules created in the org running data masking, including automations from installed managed packages.

## Masking Person Accounts

Person Account data resides on two objects, Account and Contact. To mask Person Account record data, you must configure Data Mask to mask the relevant fields wherever that data resides, whether in the Account object, in the Contact object, or in both of these objects.

Data Mask can’t bypass automations on the Contact object when Person Account objects are enabled. Therefore, to avoid the occurrence of save errors, you must manually disable automations.

## Masking the User Object

Data Mask can’t edit SFDC Admin, Automated Process, or Integration User records. You see an error message during the mask. Use the Data Filter to exclude them from your policy.

To prevent locking users out of the sandbox, use caution when masking the username field.

## Picklists Aren’t a Supported Field Type

Picklist fields such as State and Country aren’t masked when enabling a picklist in the sandbox. You see an error message during the mask.