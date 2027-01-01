---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1872f1abec4722de213003eb3acb3813f2c7ad1eac98ef3b238511e2754ad9ee
title: Prepare a Contract MTA Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_prepare_contract_mta_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_contract_mta_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d178777abff0981a98e4ba99f8df88d38fdeefdfbbcd5e75acef8e053b24049
description: Define the members and plan selections that the endorsed contract applies to.
products:
  - Insurance
release: "264"
---
# Prepare a Contract MTA Census

Define the members and plan selections that the endorsed contract applies to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- An endorsed contract version exists.
- A group census is associated with the endorsed contract.
- The census Type is Contract Mid-Term Adjustment.
- The members and plan selections affected by the endorsement are known.

The Contract MTA census is the source of truth for the members and plan selections processed by the contract endorsement.

1. Open the group census linked to the endorsed contract.
2. Verify that the census Type is Contract Mid-Term Adjustment.
3. Update the member records included in the adjustment.
4. Update the plan selections that apply to each member.
5. Review the resulting plan configuration.
6. Save the census.

Only members included in the census are processed by the adjustment. A member omitted from the census retains the existing policy.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For the Globex endorsement, include Sarah and James in the Contract MTA census. Sarah selects Medical Basic and continues Dental Basic. James selects Medical Basic and doesn’t continue Dental Basic. A Globex member who isn’t included in the census remains unchanged.

#### See Also

- [Census Lifecycle: Where Deep Clone and Field Mapping Apply](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5 "Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.")
- [How Deep Clone Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5 "Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.")