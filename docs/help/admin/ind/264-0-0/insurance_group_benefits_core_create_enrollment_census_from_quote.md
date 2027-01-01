---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e4ef4725c810ff7cf9cae77b748c1351d2a17afb350cb36a321041575c64d7
title: Create the Enrollment Census From the Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_enrollment_census_from_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618e8050d6b4647d1e72a7d7af9dbe52ac6f1d1ecc11b4441856546331888cd4
description: Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.
products:
  - Insurance
release: "264"
---
# Create the Enrollment Census From the Quote

Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- The quote is finalized.
- The contract exists.
- The quote census contains the member plan configuration.

The Deep Clone Group Census service copies member plan details, pricing, and overrides from the quote census to the enrollment census. Select the specific quote associated with the census so that the correct quote configuration is copied. The contract maps the quote plan information to the corresponding contract group plans.

1. Start the Deep Clone Group Census service.
2. Select the quote census to clone.
3. Select the quote associated with the member plan configuration you want to copy.
4. Select the contract for the enrollment census.
5. Enter a name for the enrollment census.
6. Start the clone operation.
7. Wait for the asynchronous operation to complete.
8. Review the completion notification.
9. Open the enrollment census.
10. Verify the members and dependents.
11. Verify the member plan configuration, including member-specific overrides.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., the Globex, Inc. FY2027 quote census is cloned into the Globex Inc. FY2027 enrollment census using the applicable quote and contract. The operation completes successfully with 23 members, including primary members and dependents, cloned to the enrollment census.