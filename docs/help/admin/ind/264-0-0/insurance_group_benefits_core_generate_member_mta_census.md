---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b8e753c0d1569c6535e6613f4208ec276943fdd0ad018017475b31f5fd04740
title: Generate a Member MTA Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_generate_member_mta_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_generate_member_mta_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55b3c23b80acfcf19e06ef6714a0f52ce4c55be1dfad403d3231aef64844fd39
description: Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change.
products:
  - Insurance
release: "264"
---
# Generate a Member MTA Census

Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The affected members have active policies under the contract.
- The primary members who require changes are known.
- The effective date of the change is known.
- A Screen Flow is configured with the Generate Member MTA Census invocable action.

Only sequential endorsements are supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Pass the duplicate detection keys explicitly to the API. If you use custom duplicate detection keys for census management, pass the same keys when you generate the MTA census.

After the member change is identified, generate an MTA census from the affected members’ current policies. The generated census gives the CSV preparation step a reliable starting point for the requested change.

The information and fields presented in the flow depend on how your organization configures the flow. Select Generate CSV and Include Member Plans when you need to export the current member plan configuration for a mid-term adjustment.

1. From the contract, launch the Screen Flow configured with the Generate Member MTA Census invocable action.
2. Verify that the census type is Member Mid-Term Adjustment.
3. Review the census name and Policy Effective Date. Update the date if needed.
4. Select **Generate CSV and Include Member Plans** when required for the adjustment.
5. Select **Next**, and select the primary members who require changes.
6. Wait for the asynchronous census generation process to complete.
7. Review the completion notification.
8. Open the generated group census.
9. Refresh the census and verify that the selected members and their dependents are loaded with their current policy and plan configuration.
10. In the census related list, download the attached census data document.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., Anita Sharma is selected for a marriage-related change and Michael Peterson is selected for termination. The generated census loads their current policy configuration and enrolled dependents, which provides the baseline for the required mid-term adjustments.