---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58e8e874f248e72013d35c1c6e806a9229305833db944157a4a39776a66bef0a
title: Rate Plan Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_rate_plan_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa9c38050c6a4fb377636122cda476d8b3740049c30ce906bd202a565019ea1
description: Rate plans typically fall into specific types that determine premium calculations.
products:
  - Insurance
release: "264"
---
# Rate Plan Types

Rate plans typically fall into specific types that determine premium calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

Here are the rate plan types.

| Type | Description |
| --- | --- |
| Fully Insured Health | Represents premium-based health related coverages such as medical, dental, and vision. |
| PPPM (Per Person Per Month) | Represents a fee-based service such as Administrative Service Only (ASO) policies and Employee Assistance Programs (EAP). |
| PMPM (Per Member Per Month) | Represents fee-based services such as Administrative Service Only (ASO) policies and Employee Assistance Programs (EAP). |
| PEPM (Per Employee Per Month) | Represents fee-based services such as Administrative Service Only (ASO) policies and Employee Assistance Programs (EAP). |
| Flat Fee Based (Irrespective to number of employees) | Represents fee-based services such as Administrative Service Only (ASO) policies and Employee Assistance Programs (EAP). |
| Benefit Volume | Represents the sum of coverages for all employees. This premium-based rate plan type is used for Life Insurance, Accidental Death & Dismemberment (AD&D), and Short Term and Long Term Disability |
| Covered Payroll | Represents the sum of payroll of all employees. This premium-based rate plan type is used for Life Insurance, AD&D, and Disability. Employees are usually covered up to their payroll amount under this type of coverage. |
| Fully Insured Equivalent | Estimates the premium equivalent to calculate the brokerage commissions. |

## Rate Plan Line Item

A rate tier is represented by a line item on a rate plan. The number of people enrolled in each tier determines the total premium for that tier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>