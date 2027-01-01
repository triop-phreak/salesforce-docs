---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a5454f93a8bf133c21571de96ebf163194de2347d5880776430e214312507b
title: Ship and Debit Incentives for Distributors and Their Subsidiaries (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_program_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_program_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4887baa488a4545e8849734e3f2e0f42ebad35e77d863910b8fe29f2829169ba
description: Create ship and debit programs to define multi-tiered ship and debit incentives for distributors. Define the relationships between a distributor and their subsidiaries. Here’s an example that shows a semiconductor manufacturer that creates a ship and debit program for their partner distributors.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Ship and Debit Incentives for Distributors and Their Subsidiaries (Example)

Create ship and debit programs to define multi-tiered ship and debit incentives for distributors. Define the relationships between a distributor and their subsidiaries. Here’s an example that shows a semiconductor manufacturer that creates a ship and debit program for their partner distributors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

## Create the Program

The manufacturer creates a program with these details.

- Name: EMEA Distributors Ship and Debit Program
- Status: Draft
- Start Date: January 1, 2023
- End Date: December 31, 2024
- Frequency: On Demand
- Transaction Grace Days: 7
- Program Reference Number: EMEASD01
- Type: Ship and Debit

## Enroll Partner Distributors and Model their Ship to Accounts

The manufacturer sells their products to distributors, who in turn sell the products to customers. Many distributors have regional subsidiaries. To track the types of relationships between distributors and their regional subsidiaries, the rebate program manager creates these Party Role Relationship records.

Party Role Relationship Records     
| Party Role Relationship Id | Role Name | Related Role Name | Relationship Object Name | Related Inverse Record |
| --- | --- | --- | --- | --- |
| Distributor-Distributor Regional Subsidiary-AAR | Distributor | Distributor Regional Subsidiary | Account Account Relationship | Distributor Regional Subsidiary-Distributor-AAR |
| Distributor Regional Subsidiary-Distributor-AAR | Distributor Regional Subsidiary | Distributor | Account Account Relationship | Distributor-Distributor Regional Subsidiary-AAR |
| Distributor Regional Subsidiary-Distributor Regional Subsidiary-AAR | Distributor Regional Subsidiary | Distributor Regional Subsidiary | Account Account Relationship | — |

To model the relationships between Weber Distributors, a distributor, and their regional subsidiaries, the rebate program manager creates these Account Account Relationship records.

Account Account Relationship Records    
| Account | Related Account | Party Role Relationships | Hierarchy Type |
| --- | --- | --- | --- |
| Weber Distributors | Weber Distributors Chile | Distributor-Distributor Regional Subsidiary-AAR | Parent |
| Weber Distributors Chile | Weber Distributors | Distributor Regional Subsidiary-Distributor-AAR | Child |
| Weber Distributors Laos | Weber Distributors | Distributor Regional Subsidiary-Distributor-AAR | Child |
| Weber Distributors | Weber Distributors Laos | Distributor-Distributor Regional Subsidiary-AAR | Parent |
| Weber Distributors Chile | Weber Distributors Laos | Distributor Regional Subsidiary-Distributor Regional Subsidiary-AAR | Peer |

Here are the details of the members to be enrolled in the ship and debit program.

- The manufacturer sells their products to two distributors, Weber Distributors and Obbes Distributors.
- Weber Distributor sells the products to two customers, Orivian Phones and Eqarfo Phones.
- Obbes Distributors sells the products to one customer, Funtastic Gaming Systems.

To enroll the distributors and their customers in the ship and debit program, the rebate program manager creates these Rebate Program Member records.

Rebate Program Member Records     
| Name | Program | Account | Ship To Account | Status |
| --- | --- | --- | --- | --- |
| Weber-Orivian | EMEA Distributors Ship and Debit Program | Weber Distributors | Orivian Phones | Active |
| Weber-Eqarfo | EMEA Distributors Ship and Debit Program | Weber Distributors | Eqarfo Phones | Active |
| Obbes-Funtastic | EMEA Distributors Ship and Debit Program | Obbes Distributors | Funtastic Gaming Systems | Active |

## Define the Rebate Partner Special Pricing Terms and Benefits

The manufacturer offers incentives that vary by product and rebate program members. Some incentives have different reference prices based on varying product quantities or time periods.

- If Weber Distributors sells up to 30 units of the Mobile F9 Chip product to Orivian Phones, Weber Distributors is offered a discount of 10% against the sales price of $100 per unit.
- If Obbes Distributors sells up to 50 units of the Gaming R2 Chip product to Funtastic Gaming Systems, Obbes Distributors offered a discount of $30 per unit against the sales price of $190 per unit.
- If Weber Distributors sells the Mobile X4 Chip product to Eqarfo Phones, Weber Distributors is offered these incentives.
    - A $130 reference price per unit if Weber Distributors sells the products between January 1 and December 31, 2023.
    - A $120 reference price per unit if Weber Distributors sells the products between January 1 and December 31, 2024.
- If Obbes Distributors sells the Gaming P4 Chip product to Funtastic Gaming Systems, Obbes Distributors is offered these incentives.
    - A $140 reference price per unit if Obbes Distributors sells 51–60 units of the product.
    - A $125 reference price per unit if Obbes Distributors sells 61–70 units of the product.

The manufacturer creates these Rebate Partner Special Pricing Term records.

Rebate Partner Special Pricing Term Records         
| Name | Rebate Program Member | Product | Product Quantity | Product Unit Quantity of Measure | Sale Price Per Unit | Discount | Status | What’s the Effective Reference Price Per Unit? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile F9 Chip Incentive | Weber-Orivian | Mobile F9 Chip | 30 | Discrete | $100 | 10% | Active | $90 |
| Gaming R2 Chip Incentive | Obbes-Funtastic | Gaming R2 Chip | 50 | Discrete | $190 | $30 | Active | $160 |
| Mobile X4 Chip Incentive | Weber-Eqarfo | Mobile X4 Chip | 45 | Discrete | $150 | — | Active | Depends on the special pricing term benefits. |
| Gaming P4 Chip Incentive | Obbes-Funtastic | Gaming P4 Chip | 70 | Discrete | $160 | — | Active | Depends on the special pricing term benefits. |

The manufacturer creates special pricing term benefits for the Mobile X4 Chip Incentive and Gaming P4 Chip Incentive special pricing terms.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Rebate Partner Special Pricing Benefit Records">
        <caption>Rebate Partner Special Pricing Benefit Records</caption>
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e685">Rebate Partner Special Pricing Term</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e688">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e691">Minimum Quantity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e694">Maximum Quantity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e697">Effective Start Date</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e701">Effective End Date</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12892e704">Reference Price Per Unit </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rebate Partner Special Pricing Term" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d12892e685 ">Mobile X4 Chip Incentive</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e688 ">Silver Tier Mobile X4 Chip Incentive</td>

            <td data-label="Minimum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e691 ">—</td>

            <td data-label="Maximum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e694 ">—</td>

            <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e697 ">January 1, 2023</td>

            <td data-label="Effective End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e701 ">December 31, 2023</td>

            <td data-label="Reference Price Per Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e704 ">$130</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e688 ">Gold Tier Mobile X4 Chip Incentive</td>

            <td data-label="Minimum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e691 ">—</td>

            <td data-label="Maximum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e694 ">—</td>

            <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e697 ">January 1, 2024</td>

            <td data-label="Effective End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e701 ">December 31, 2024</td>

            <td data-label="Reference Price Per Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e704 ">$120</td>

          </tr>
          <tr class="">
            <td data-label="Rebate Partner Special Pricing Term" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d12892e685 ">Gaming P4 Chip Incentive</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e688 ">Silver Tier Gaming P4 Chip Incentive</td>

            <td data-label="Minimum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e691 ">51</td>

            <td data-label="Maximum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e694 ">60</td>

            <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e697 ">—</td>

            <td data-label="Effective End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e701 ">—</td>

            <td data-label="Reference Price Per Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e704 ">$140</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e688 ">Gold Tier Gaming P4 Chip Incentive</td>

            <td data-label="Minimum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e691 ">61</td>

            <td data-label="Maximum Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e694 ">70</td>

            <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e697 ">—</td>

            <td data-label="Effective End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e701 ">—</td>

            <td data-label="Reference Price Per Unit" class="slds-cell-wrap" style="vertical-align:top;" headers="d12892e704 ">$125</td>

          </tr>
        </tbody>
      </table>