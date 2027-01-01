---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2426b88f2d9736cd8645f1808f49a5baf26c07f32153f1c3836cec9dce887cfd
title: Group Census CSV for a New Group Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_census_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095d550df769d1b549f5fa8ec87f42c0ace721163f006662f1f3efb76f98b92a
description: Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.
products:
  - Insurance
release: "264"
---
# Group Census CSV for a New Group Quote

Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

A group census CSV is the file that provides the member and dependent information used to set up group benefits for a new group insurance quote. Get the census information from the customer contact and prepare a CSV that includes the members and dependents to be covered and their group class assignments.

When you use a census CSV to configure member benefits, the Override Type field determines whether a member receives the standard group class configuration or a member-specific configuration.

- **Default**: The member receives the standard plan configuration for their group class.
- **Override Attributes**: The member keeps the standard contract plan and can use customized attribute values.
- **Override Plans and Attributes**: The member can use a plan or coverage outside their group class's default configuration and can also use customized attribute values.
- A blank Override Type value is treated the same as Default.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., the customer contact provides the census for the 2027 group. Most Managers use the standard Manager configuration, while Anita Sharma needs Extended Care and a different Out Patient deductible. Her row can therefore identify the member as requiring an override while the rest of the census uses the standard group class configuration.

## Considerations

- For dependents, include the Association with Primary Member information.
- A dependent inherits the root plan from the primary member when the plan columns are blank.
- A dependent can't be assigned a different root plan from the primary member.
- A dependent can't enroll in a coverage category that the primary member has declined.
- A dependent can receive a coverage that the primary member hasn't explicitly selected when the primary member holds the root product.
- When a member needs a plan that isn't part of an existing Contract Group Plan, use Override Plans and Attributes. The system can create the Contract Group Plan automatically.
- Use unique First Name, Last Name, and Email values so that the system can identify members correctly during processing.
- Attribute updates aren't supported through CSV upload for primary members or dependents. Use the individual census management APIs to update attribute values.

For example, a member who uses the standard group class configuration can leave Override Type blank or use Default.