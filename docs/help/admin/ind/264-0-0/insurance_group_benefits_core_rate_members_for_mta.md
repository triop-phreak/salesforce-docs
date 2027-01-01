---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 605a48f2238f60863ef717f6f7a7cae6bb664b7ac2815ca3bdeabb535ca974b4
title: Rate Members for the MTA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_rate_members_for_mta.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_members_for_mta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cd076eb546fdb22befc79aa5fb30ef585fa28c7b0316e53ef3e16d3307e7f64
description: Calculate the resulting premium, tax, and fee amounts for the members on an MTA census.
products:
  - Insurance
release: "264"
---
# Rate Members for the MTA

Calculate the resulting premium, tax, and fee amounts for the members on an MTA census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The MTA census was uploaded successfully.
- The member, dependent, plan, and coverage information is updated.

After the MTA census reflects the requested changes, rate the affected members to calculate the resulting costs before you apply the changes to their policies.

1. Open the updated MTA census.
2. Review the updated member and plan configuration.
3. Select **Rate** to rate every member on the census, or select specific members and select **Rate Selected** to rate only those members.
4. Wait for the rating process to complete.
5. Review the completion notification.
6. Refresh the census to view the updated pricing.

The rating process uses the updated member configuration and effective dates to calculate the resulting premiums, taxes, and fees.