---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1654861530a1159eda3f2bf2d8f4cf09fcdc6394d89154fb31cda0949584e292
title: Considerations for Policies and Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_considerations_policy_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_considerations_policy_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed42a29f4a17946fb487460706a6af055df262d7255e2869ac4db357f15ece83
description: Review these points to better understand the information that appears on the Policy component.
products:
  - Financial Services
release: "264"
---
# Considerations for Policies and Claims

Review these points to better understand the information that appears on the Policy component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- When you hover over the Open Claims KPI, the expanded lookup card shows a View All link only when three or more claims are open. The View All link opens the Claims list view. You can edit the compact layout for the Claim object to include more fields on the lookup card.
- When you hover over the Up for Renewal KPI, the expanded lookup card shows a View All link only when three or more policies are up for renewal. The View All link opens the Insurance Policies list view. You can edit the compact layout for the Insurance Policy object to include more fields on the lookup card.
- A KPI includes a record only when certain fields in that record are populated and they match the criteria specific to that KPI. For example, when calculating Premium Paid, a policy is counted only when it meets all these criteria:
    
    - The policy is owned by the user whose records you are viewing.
    - The policy is active (IsActive = True).
    
    Use this table to learn how KPIs are calculated.
    
      
    | KPI | Description | Calculation |
    | --- | --- | --- |
    | Premium Paid | The sum of the active policy premiums. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE NameInsuredId = Current Account AND IsActive = TRUE |
    | Up for Renewal | The list of active policies that are pending renewal in the next 90 days. | Policies FROM InsurancePolicy WHERE NameInsuredId = Current Account AND IsActive = TRUE AND RenewalDate in next 90 days, ORDER BY RenewalDate |
    | Open Claims | User’s open claims list. | Claims FROM Claim WHERE AccountId = Current Account AND IsClosed = FALSE, ORDER BY LastModifiedDate |
    | Claims Paid | The sum of the approved and paid amount for all closed claims. | SUM (ApprovedAmount) FROM Claim WHERE AccountId = Current Account AND IsClosed = TRUE AND ApprovedAmount Is Not Null |