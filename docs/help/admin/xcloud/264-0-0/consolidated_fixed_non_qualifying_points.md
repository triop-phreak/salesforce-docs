---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f476dc2fd1d250a25cb6d44ba746fccc139f64e824b61034e91a89ef292d940
title: Consolidation of Fixed-Type, Non-Qualifying Points for Expiration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/consolidated_fixed_non_qualifying_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.consolidated_fixed_non_qualifying_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0b0a7c1fe3fb748515c230b5223e67f80e0e4fcf1dcaead86b7fc00637782d5
description: Automate the consolidation and expiry of fixed-type, non-qualifying points of members. You can consolidate members' points in the Loyalty Aggregated Point Expiration Ledger object in real time or in batches. By aggregating non-qualifying points in the Loyalty Aggregated Point Expiration Ledger object, you can decouple the points expiration process from the Loyalty Ledger records.
products:
  - Loyalty Management
release: "264"
---
# Consolidation of Fixed-Type, Non-Qualifying Points for Expiration

Automate the consolidation and expiry of fixed-type, non-qualifying points of members. You can consolidate members' points in the Loyalty Aggregated Point Expiration Ledger object in real time or in batches. By aggregating non-qualifying points in the Loyalty Aggregated Point Expiration Ledger object, you can decouple the points expiration process from the Loyalty Ledger records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip Salesforce recommends consolidating and expiring member points. Some advantages of consolidating points are:

- The expiration date of points credited back to members for canceled redemption is automatically calculated.
- The points that are debited from members for canceled accruals are deducted based on the activity date of the canceled transaction and points aren’t deducted using the first-in, first-out model.
- Members can be provided a simple break-up of their points by their expiration date.

Records are created in the Loyalty Aggregated Point Expiration Ledger object based on:

- Loyalty program member
- Currency associated with the member
- Expiration date of the points

A record is created for each member when their points for a currency expire on a particular date. A record is updated when the associated member is credited points that are of the associated currency and have the same expiration date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The Loyalty Aggregated Point Expiration Ledger object can't be customized. The object isn't available in the Object Manager or in the Loyalty Management app.

Here are the scenarios where you can consolidate points for expiration in the Loyalty Aggregated Point Expiration Ledger object:

- Points credited by multiple ledgers expire on the same date. For example, multiple Loyalty Ledger records are created for a transaction because multiple promotions are applied to the transaction.
- Expiration of member points is extended until the end of the month.
- Loyalty Ledger records must be archived to ensure that your org remains within the record limit.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Don't archive loyalty ledgers:

- If the currency has an escrow period, points credited by the ledgers are rolled to the members' points balance.
- Until the associated transaction journals' reversal period is over.

## Consolidate Points in Real Time

You can consolidate member points in the Loyalty Aggregated Point Expiration Ledger object as soon as points are credited to members. To consolidate member points in real time, turn on the Consolidate members’ fixed non-qualifying points in real-time setting.

After you turn on the setting, clone the Aggregate Fixed Non-Qualifying Points in Expiration Ledgers Data Processing Engine definition and run the definition one time. This run ensures that points credited to members before you turned on the setting are consolidated in the Loyalty Aggregated Point Expiration Ledger object.

To expire member points, clone the Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers Data Processing Engine definition and run it based on your requirements. You can use a scheduled flow to run the definition to expire points based on your loyalty program’s non-qualifying currency expiration model.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip Salesforce recommends that you consolidate points in real time when you have a high volume of member transactions every day. Consolidation of points in real time is a more efficient process than consolidating members’ points in batches by using Data Processing Engine.

## Consolidate Points in Batches

You can consolidate member points in batches. For example, consolidate member points one time a day or at a frequency of your choice. To consolidate member points in batches, clone the Aggregate Fixed Non-Qualifying Points in Expiration Ledgers Data Processing Engine definition and use a scheduled flow to run it based on your requirement.

To expire member points, clone the Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers Data Processing Engine definition and run it based on your requirements. You can use a scheduled flow to run the definition to expire points based on your loyalty program’s non-qualifying currency expiration model.

## What Happens When Points Are Adjusted and When Transactions Are Canceled?

Here’s how members’ points are adjusted when transactions are canceled or points are adjusted:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49665e158">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49665e161">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e158 ">Points are credited to a member for a canceled redemption</td>

            <td data-label="Result" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49665e161 ">
              <ul>
                <li>If a Loyalty Aggregated Point Expiration Ledger record is available for the member and
                  if the expiration date isn’t the same as the expiration date of the credited points, the
                  credited points are added to the record.</li>

                <li>If a Loyalty Aggregated Point Expiration Ledger record is available for the member and
                  if the expiration date is the same as the expiration date of the credited points, a record
                  is created for the expiration date.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e158 ">Points are credited to a member for positive points adjustment</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e158 ">Points are debited from a member’s point balance for a canceled accrual</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e161 ">Points are deducted from the Loyalty Aggregated Point Expiration Ledger record where
              the expiration date is the same as the expiration date of the points that were initially
              credited to the member.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e158 ">Points are debited from a member’s point balance for negative points
              adjustment</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d49665e161 ">Points are deducted from the Loyalty Aggregated Point Expiration Ledger record with
              the latest points expiration date.</td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Maria Jimenez, a loyalty program member, recently placed an order with two order lines, creating one transaction journal for each order line. The first transaction credits Maria 200 Reward Points. The second transaction journal credits Maria 100 Reward Points. Reward Points is a non-qualifying currency that expires based on a fixed model at the end of January 2023.

After points are credited to members, a Loyalty Aggregated Point Expiration Ledger record is created:

    
| Member | Currency | Expirable Points | Expiration Date | Status |
| --- | --- | --- | --- | --- |
| Maria Jimenez | Reward Points | 300 | January 31, 2023 | Active |

Maria places another order with one order line a couple of days later. Maria is credited 300 Reward Points for this transaction. These points also expire at the end of January 2023. Maria's Loyalty Aggregated Point Expiration Ledger records look like this after points are consolidated for the transaction:

    
| Member | Currency | Expirable Points | Expiration Date | Status |
| --- | --- | --- | --- | --- |
| Maria Jimenez | Reward Points | 600 | January 31, 2023 | Active |

The Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers definition is run on January 31, 2023. Here's what Maria's Loyalty Aggregated Point Expiration Ledger records look like:

   
| Member | Currency | Expirable Points | Status |
| --- | --- | --- | --- |
| Maria Jimenez | Reward Points | 600 | Inactive |

- **[Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Real Time](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_points_consolidation_real_time.htm&release=264.0.0&type=5)**  
    You can consolidate members’ fixed-type, non-qualifying points as soon as they’re credited to members.
- **[Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Batches](https://help.salesforce.com/s/articleView?id=xcloud.enable_points_consolidation.htm&release=264.0.0&type=5)**  
    You can choose to consolidate member points in batches. After points are credited to members, you can run a Data Processing Engine definition to consolidate members’ fixed-type, non-qualifying points. You can run another Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. When you enable this setting, the system adds two template Data Processing Engine definitions to your org.
- **[Aggregate Fixed Non-Qualifying Points in Expiration Ledgers](https://help.salesforce.com/s/articleView?id=xcloud.aggregate_fixed_non_qualifying_points_dpe.htm&release=264.0.0&type=5)**  
    Run the Aggregate Fixed Non-Qualifying Points in Expiration Ledgers Data Processing Engine definition if you decide to consolidate members’ fixed-type, non-qualifying points in batches. Before you run the definition, make sure that there are no duplicate loyalty aggregated points expiration ledgers.
- **[Expire Fixed Non-Qualifying Points by Using Aggregated Expiration Ledgers](https://help.salesforce.com/s/articleView?id=xcloud.expire_aggregated_fixed_non_qualifying_points_dpe.htm&release=264.0.0&type=5)**  
    Use the Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. Run the definition to expire member points regardless of whether you’re consolidating member points in real time or in batches.
- **[Expire Fixed Non-Qualifying Points by Using Aggregation Ledgers and Traceable Ledgers](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_expire_aggregated_traceable_fixed_nqp_dpe.htm&release=264.0.0&type=5)**  
    Use the Expire Fixed Non-Qualifying Points Using Aggregation Ledgers and Traceable Ledgers Data Processing Engine definition to expire fixed-type, non-qualifying points for members and currencies without pending traceability ledgers. Run the definition to expire member points regardless of whether you’re consolidating member points in real time or in batches.

#### See Also

- [_Salesforce Help_: Enable Consolidation of Members' Fixed-Type, Non-Qualifying Points](https://help.salesforce.com/s/articleView?id=xcloud.enable_points_consolidation.htm&release=264.0.0&type=5 "You can choose to consolidate member points in batches. After points are credited to members, you can run a Data Processing Engine definition to consolidate members’ fixed-type, non-qualifying points. You can run another Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. When you enable this setting, the system adds two template Data Processing Engine definitions to your org.")