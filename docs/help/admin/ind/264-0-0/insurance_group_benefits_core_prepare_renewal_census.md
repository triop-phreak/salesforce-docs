---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efc6b4ec094235ae7aa7b2ff7490aabab986978f804d38810dc82619dcd5cd7b
title: Prepare a Renewal Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_prepare_renewal_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_renewal_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58a36bf47abe17f9c5d08e8c87d2c7f508aba494aad645df4a5236158597d1c0
description: Define the members, plans, and dependent coverage for the upcoming contract term.
products:
  - Insurance
release: "264"
---
# Prepare a Renewal Census

Define the members, plans, and dependent coverage for the upcoming contract term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The renewed contract exists.
- The group census is linked to the renewed contract.
- The census Type is Renewal.

The renewal census identifies which members receive policies for the new contract term and which plans and dependent coverage they receive.

1. Open the renewal census.
2. Review the members included in the new term.
3. Add or remove members as required.
4. Review each member’s plan selections.
5. Review dependent information.
6. Review member-specific plan configuration.
7. Save the census.

Only members included in the renewal census receive policies for the new term.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., include Emily and the applicable Medical Diamond and Dental Gold selections in the renewal census. Include any dependents who should receive coverage under the new term.

#### See Also

- [Census Lifecycle: Where Deep Clone and Field Mapping Apply](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5 "Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.")
- [Review Renewal Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_renewal_costs.htm&release=264.0.0&type=5 "Compare previous and updated costs before creating policies for the upcoming term.")