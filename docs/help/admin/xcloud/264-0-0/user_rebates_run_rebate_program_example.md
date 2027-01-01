---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825f331503880f80c0b625ad130194fc20a62046b21f607a1c9537f6693b9c26
title: Run a Rebate Program for AMER and LATAM Partners (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_run_rebate_program_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19dd1da3dc3a4f1864574981fd34e652c1b358df0b5a1efa9d22ee3df52b3889
description: This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Run a Rebate Program for AMER and LATAM Partners (Example)

This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Program Specifications

A company has designed a new rebate program with these specifications:

- The program is for a year and payouts are made each quarter.
- Partners in the AMER and LATAM regions are enrolled.
- A volume-based rebate is offered to the partners.
- Purchase of the product, Turbo Electric Car, wouldn’t be considered for payouts.
- The benefits vary with the car purchased.

## Create the Program and Add Partners

The company creates an annual rebate program for partners in two regions and aims to increase the sales of two top-selling products.

Create a Rebate Program record with these details:

  
| Field | Value | Description |
| --- | --- | --- |
| Name | AMER and LATAM Partners Program | User-defined name of the program. |
| Status | Draft | New rebate programs have draft status. |
| Start Date | January 1, 2022 | The start date of the program. |
| End Date | December 31, 2022 | The end date of the program. |
| Frequency | Quarterly | Payouts are generated quarterly. |
| Payout Calculation Days | 5 | Payout calculations are finalized five days after the end of each period. |
| Transaction Grace Days | 3 | Proof of sales can be submitted up to three days after the end of the period. |

![A new Rebate Program record with quarterly payouts and annual duration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_program.png)

Enroll members into the rebate program:

- The company has an Accounts list view of their partners in the LATAM region. Add the list of accounts to the rebate program. ![Add Member List popup with all LATAM accounts in a list view added to a rebate program.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_memberlist.png)
- The company has only two partner accounts in the AMER region. Add the accounts individually.
    
    ![Acme Motor Rentals account added as a single member to a rebate program.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_member.png)

These payout periods are generated automatically:

    
| Name | Start Date | End Date | Transaction Grace Date | Payout Calculation Date |
| --- | --- | --- | --- | --- |
| FQ1 FY 2021 | January 1, 2022 | March 31, 2022 | April 3, 2022 | April 5, 2022 |
| FQ2 FY 2021 | April 1, 2022 | June 30, 2022 | July 3, 2022 | July 5, 2022 |
| FQ3 FY 2021 | July 1, 2022 | September 30, 2022 | October 3, 2022 | October 5, 2022 |
| FQ4 FY 2021 | October 1, 2022 | December 31, 2022 | January 3, 2023 | January 5, 2023 |

![Four quarterly payout periods in a rebate program.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_periods.png)

## Create the Volume-Based Rebate Type

Create the volume-based rebate type with these specifications:

  
| Field | Value | Description |
| --- | --- | --- |
| Name | Volume-Based Incentives | User-defined name of the rebate type. |
| Rebate Program | AMER and LATAM Partners Program | Program associated with the rebate type. |
| Calculation Type | Aggregate Based | Aggregates the qualifying transactions by member. |
| Calculation Definition | Aggregate by Member\_Demo | Admin clones and customizes the Aggregate by Member data processing engine template. |
| Aggregation Object | Rebate Member Product Aggregate | Default aggregate object that stores the aggregation calculation results. |
| Measure Type | Amount Per Unit | Payout is offered for an amount per unit of the Total Transaction Quantity. |
| Measure Field | Total Transaction Quantity | Payout is based on the aggregated total quantity for a period recorded by a member as defined by this field on the Rebate Member Product Aggregate object. |
| Benefit Qualifier Field | Total Transaction Quantity | Field that is used to qualify the member from one benefit tier to the next. |
| Calculation Method | Retrospective | The full applicable benefit is applied to the Total Transaction Quantity value. |

![A volume-based rebate type for aggregated transaction quantity associated with a rebate program.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_rebatetype.png)

## Define Product Eligibility for Rebate Types

The Volume-Based Incentives rebate type isn’t applicable for purchase of Turbo Electric Car.

The program manager:

- In the Select Records When field, selects **All conditions are met (AND)**.
- Specifies these conditions:
    - Field: **Product**
    - Operator: **Not Equals**
    - Value: **Turbo Electric Car**

![Eligibility criteria to exclude transactions for a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_eligibility.png)

## Create Benefit Mapping

Benefits for the rebate type differ across two products, Grand SUV and Classic Sedan. So, Product is the criteria by which the benefits vary. Product is an available field on both the Rebate Member Product Aggregate and the Program Rebate Type Benefit objects.

Map the fields by using benefit mapping.

  
| Field | Value | Description |
| --- | --- | --- |
| Aggregate Field | Product ID | Field on the Rebate Member Product Aggregate that is used to aggregate data by product. |
| Benefit Field | Product | Field on the Program Rebate Type Benefit that serves as a criteria for benefits. |
| Program Rebate Type | Volume-Based Incentives | Lookup field to the Rebate Type that associates benefit mapping with the Volume-Based Incentives rebate type. |

![Benefit mapping for Product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_mappings.png)

## Add Benefits

Create the benefit tiers:

- For Grand SUV, the benefits are scaled based on the total transaction quantity.
- For Classic Sedan, a flat rebate is offered on achieving a quantity threshold.

    
| Benefit Tier Name | Minimum Range Value (Total Transaction Quantity) | Maximum Range Value (Total Transaction Quantity) | Applied Benefit Value (Amount Per Unit) | Product (Mapped Benefit Criteria) |
| --- | --- | --- | --- | --- |
| Bronze Tier Grand SUV Benefit | 250,000 | 500,000 | 2000 | Grand SUV |
| Gold Tier Grand SUV Benefit | 500,001 | Not applicable | 4000 | Grand SUV |
| Classic Sedan Flat Tier Benefit | 500,000 | Not applicable | 5500 | Classic Sedan |

![Three benefit tiers associated with a rebate type benefit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/run_rebate_program_example_benefits.png)