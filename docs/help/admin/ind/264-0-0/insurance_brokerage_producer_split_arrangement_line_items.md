---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dbd3b6516f209e6499519dae3a20f5c03e0af05887486453e6d9a2838e8a03c
title: Producer Split Arrangement and Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_arrangement_line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_arrangement_line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 909c1c86612e00385a5e99afe83c6697870d896d613b242522489119534c63ad
description: Create a producer split arrangement record and line items to define the percentage of split allocated to each producer, and then associate it with an account or insurance policy. This applies to explicit producer split arrangement definitions, producer role split arrangement definitions, and subsequent producer split arrangements.
products:
  - Insurance
release: "264"
---
# Producer Split Arrangement and Line Items

Create a producer split arrangement record and line items to define the percentage of split allocated to each producer, and then associate it with an account or insurance policy. This applies to explicit producer split arrangement definitions, producer role split arrangement definitions, and subsequent producer split arrangements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

## Create the Producer Split Arrangement

Create a producer split arrangement to define how a producer's commission is split with another producer, producer group, or agency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d350340e131">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e131 ">To create the producer split arrangement:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e131 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Producer Split Arrangements**.
2. Click **New** and enter the required information.
    
    - Don’t enter an end date for new splits. Provide an end date only if you don’t want to assign this split arrangement to new assignments.
    - Select Line of Business and Line of Coverage if you want to filter the producer roles or producer split arrangements based on these values during producer role and producer split assignments.
3. Save your changes.
    
    A message confirms that the producer split arrangement record is created.

## Create the Producer Split Arrangement Line Items

Specify how to allocate commission payments to producers and producer roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d350340e263">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e263 ">To create the producer split arrangement line items:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e263 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the Producer Split Arrangement record, on the Arrangement Line Items related list, click **New**.
2. In the New Producer Split Arrangement Line Item window, enter the required details.
    
    | Field name | description |
    | --- | --- |
    | Name | The name of the producer split arrangement line item record. This field is autogenerated. |
    | Producer | The producer associated with the line item. |
    | Producer Split Arrangement | The parent producer split arrangement associated with the line item. |
    | Split Type | The type of split. For example, Commission, Bonus, or Overrides. |
    | Producer Relation Type | The relationship of the producer with the brokerage. |
    | Producer Role | The role of the producer associated with the line item. For example, Primary or Secondary. |
    | Split Percentage | The commission percentage associated with the split. |
    | Split Amount | The flat amount that the producer gets paid for the split. |
    | Receive Rounded Amount | Specifies which producer receives the rounded up amount during uneven split. |
    | Subsequent Producer Split Arrangement | The subsequent producer split arrangement associated with the line item. |
    
    The split percentage total for all line items related to a producer split arrangement can be less than 100%, but if it exceeds 100%, the commission processing fails.
3. Save your changes.
    
    A message confirms that the producer split arrangement line item record is created.

### Considerations and Limitations for Split Amount and Split Percentage Fields

Here are a few things to keep in mind when dealing with split amounts and percentages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

- When processing a commission statement for split arrangement line items, the system first processes the line items with fixed split amounts. After allocating these fixed amounts, the remaining balance is then distributed among the line items with split percentages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note This logic applies to each producer split arrangement, even within hierarchies.
- The split amount for a producer split arrangement line item can't be negative.
- If the commission amount of a commission statement line item is negative, then the producer split arrangement line items with split amount aren't considered for processing.
- For an split arrangement line item, you can enter either a split amount or a percentage, but not both.
- In a multi-currency organization, the commission amount and split amount must be in the same currency.

### Rounding Commission Amounts in Producer Split Arrangement

When processing a commission statement, the rounding logic ensures that the system creates producer commission records with precise amounts that round to an appropriate currency denomination, which is two significant digits after decimal point. The Receive Rounded Amount field on the Producer Split Arrangement Line Item record page specifies the specific split arrangement line item that must receive the rounded commission amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

Here are some rules that the rounding logic follows.

- If a producer split arrangement line item has the Receive Rounded Amount field set to true, the amount is rounded to the nearest 0.0X (two significant digits after the decimal point) value. For example, 0.006 is rounded to 0.01, and 0.004 is rounded to 0.00.
- The system processes only one producer split arrangement line item per split type that has the Receive Rounded Amount field set to true within a single producer split arrangement.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d350340e580">Total Commission Amount: $100.00</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e586">Line Item</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e589">Percentage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e592">Split Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e595">Roundup Indicator</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e598">FInal Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e586 ">Line Item 1</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e589 ">30</td>

                    <td data-label="Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e592 ">Commission</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e595 ">True</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e598 ">$30</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e586 ">Line Item 2</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e589 ">40</td>

                    <td data-label="Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e592 ">Bonus</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e595 ">True</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e598 ">NA</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e586 ">Line Item 3</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e589 ">70</td>

                    <td data-label="Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e592 ">Commission</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e595 ">False</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e598 ">$70</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e586 ">Line Item 4</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e589 ">60</td>

                    <td data-label="Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e592 ">Bonus</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e595 ">False</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e580 d350340e598 ">NA</td>

                  </tr>
                </tbody>
              </table>
- If more than one producer split arrangement line item has the Receive Rounded Amount set to true, the system generates a failure message during commissions processing. The same logic applies to producer relationship.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d350340e696">Total Commission Amount: $100.00</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e702">Line Item</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e705">Percentage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e708">Roundup Indicator</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e702 ">Line Item 1</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e705 ">30</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e708 ">True</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e702 ">Line Item 2</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e705 ">40</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e708 ">True</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e702 ">Line Item 3</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e705 ">30</td>

                    <td data-label="Roundup Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e696 d350340e708 ">False</td>

                  </tr>
                </tbody>
              </table>
    
    The system generates a failure message because more than one line item has the Received Rounded Amount set to True.
- If none of the producer split arrangement line item records have the Receive Rounded Amount field set to true, the system uses the calculated amount and may result in a marginal error.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:24.69135802469136%">
                  <col style="width:24.938271604938272%">
                  <col style="width:25.185185185185187%">
                  <col style="width:25.185185185185187%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d350340e774">Total Commission Amount: $100.13</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e780">Line Item</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e783">Percentage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e786">Calculated Amount</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e789">FInal Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e780 ">Line Item 1</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e783 ">30</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e786 ">$30.039</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e789 ">$30.039</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e780 ">Line Item 2</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e783 ">20</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e786 ">$20.026</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e789 ">$20.026</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e780 ">Line Item 3</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e783 ">50</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e786 ">$50.065</td>

                    <td data-label="FInal Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e774 d350340e789 ">$50.065</td>

                  </tr>
                </tbody>
              </table>
- When the Receive Rounded Amount is set to true for one of the line items, the amount will be rounded down after the split calculation from the other line items and rounded up to the one that has the rounded amount set to true.
- If the total splits don’t match the initial amount after rounding, the adjustment amount is added to the line item that has Receive Rounded Amount set to true.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d350340e872">Total Commission Amount: $100.13</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e878">Line Item</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e881">Percnetage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e884">ROund up Indicator</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e887">Calculated Amount</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e890">Rounded Amount</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e894">Final Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e878 ">Line Item 1</td>

                    <td data-label="Percnetage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e881 ">30</td>

                    <td data-label="ROund up Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e884 ">True</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e887 ">$30.039</td>

                    <td data-label="Rounded Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e890 ">$30.04</td>

                    <td data-label="Final Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e894 ">$30.05</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e878 ">Line Item 2</td>

                    <td data-label="Percnetage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e881 ">20</td>

                    <td data-label="ROund up Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e884 ">False</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e887 ">$20.026</td>

                    <td data-label="Rounded Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e890 ">$20.02</td>

                    <td data-label="Final Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e894 ">$20.02</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e878 ">Line Item 3</td>

                    <td data-label="Percnetage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e881 ">50</td>

                    <td data-label="ROund up Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e884 ">False</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e887 ">$50.065</td>

                    <td data-label="Rounded Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e890 ">$50.06</td>

                    <td data-label="Final Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e872 d350340e894 ">$50.06</td>

                  </tr>
                </tbody>
              </table>
    
    The adjustment of $0.01 is given to Line Item 1.
- If the split percentages don’t add up to 100%, no adjustments are made.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                  <col style="width:16.666666666666664%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d350340e995">Total Commission Amount: $100.13</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1001">Line item</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1004">Percentage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1007">ROund up Indicator</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1010">Calculated Amount</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1013">Rounded Amount</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350340e1017">Final Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Line item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1001 ">Line Item 1</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1004 ">30</td>

                    <td data-label="ROund up Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1007 ">True</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1010 ">$30.039</td>

                    <td data-label="Rounded Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1013 ">$30.04</td>

                    <td data-label="Final Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1017 ">$30.04</td>

                  </tr>
                  <tr class="">
                    <td data-label="Line item" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1001 ">Line Item 2</td>

                    <td data-label="Percentage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1004 ">20</td>

                    <td data-label="ROund up Indicator" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1007 ">False</td>

                    <td data-label="Calculated Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1010 ">$20.026</td>

                    <td data-label="Rounded Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1013 ">$20.02</td>

                    <td data-label="Final Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d350340e995 d350340e1017 ">$20.02</td>

                  </tr>
                </tbody>
              </table>
    
    No adjustements are made in this scenario.