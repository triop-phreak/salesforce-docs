---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5449945668d7c4fe1de5be9e884dba82047a0b9e206b28e35a478e6ca0caad63
title: How Appraisal Management Records Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_info_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_info_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84490f84da1048ad9770e5aa3010e64050d59cfac66acd230b40f4b89f9f9e05
description: Sales reps can efficiently capture trade-in interest on behalf of customers or prospects, estimate trade-in values, and seamlessly process vehicle trade-ins through appraisal management. Understand how different information is modeled in appraisal records.
products:
  - Automotive
release: "264"
---
# How Appraisal Management Records Work Together

Sales reps can efficiently capture trade-in interest on behalf of customers or prospects, estimate trade-in values, and seamlessly process vehicle trade-ins through appraisal management. Understand how different information is modeled in appraisal records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Neo Motors, an original equipment manufacturer, wants to increase revenue and improve customer satisfaction by efficiently conducting vehicle appraisals. At Neo Motors, customers and prospects request for different types of appraisals for their vehicles, such as trade-in, sales, or valuation assessments.

Here's how a sales rep at Neo Motors creates sample records.

## Appraisals

Sales reps can initiate an appraisal easily from the Lead, Opportunity, Account, Financial Account, or Case record pages. They can quickly create an appraisal record for a vehicle by adding a few basic details.

    
| Lead | Appraisal Record | Purpose Type | Validity End Date | Fee |
| --- | --- | --- | --- | --- |
| Mr. Andy Smith | APL-020 | Trade-in | February 12, 2025 | US$50 |

After an appraisal record is created, sales reps can enter granular information for the vehicles to be appraised in appraisal item records.

## Appraisal Items

An appraisal record can have multiple appraisal item records, each storing information for a separate vehicle. When users create an appraisal item record, they can search for a vehicle already existing in the system by using its vehicle identification number. Users can also search for information of a vehicle that doesn't exist in the system by using its make and model details or its license plate number. Sales reps can also improve valuation precision by specifying the customer asking value and ownership type of the vehicle in the appraisal item guided flow. Valuations are individually created for each appraisal item record, based on the market sources configured by the admin.

         
| Appraisal Item Record | Model Year | Make Name | Model Name | Trim Type | Mileage | Registration Zip Code | Vehicle Condition | Ownership Type | Customer Asking Value |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| APLI-001 | 2022 | Neo Motors | NeoGen | LXi | 2092 | 26497 | Fair | 1st Owner | $29,300 |
| APLI-002 | 2023 | Neo Motors | NeoStar | VDi | 16789 | 23149 | Very Good | 2nd Owner | $18,000 |

## Appraisal Item Add-Ons

When sales reps create an appraisal item record, they can specify whether any modifications were made to the vehicle that's appraised. To improve the accuracy of valuations, they can also specify the equipments added to the vehicle. They can later add or edit these add-ons.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e299">Appraisal Item Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e302">Is the vehicle customized?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e305">Are there additional accessories in the vehicle?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e308">Appraisal Item Add-ons</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e311">Add-on Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Appraisal Item Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e299 ">APLI-001</td>

            <td data-label="Is the vehicle customized?" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e302 ">Yes</td>

            <td data-label="Are there additional accessories in the vehicle?" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e305 ">Yes</td>

            <td data-label="Appraisal Item Add-ons" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e308 "><a name="auto_tam_info_representation__ul_wtv_p13_ydc"><!-- --></a>
              <ul id="auto_tam_info_representation__ul_wtv_p13_ydc">
                <li>Safety Lock</li>

                <li>Wheel Protection Pack</li>

              </ul>
            </td>

            <td data-label="Add-on Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e311 ">Security Accessory</td>

          </tr>
          <tr class="">
            <td data-label="Appraisal Item Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e299 ">APLI-002</td>

            <td data-label="Is the vehicle customized?" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e302 ">No</td>

            <td data-label="Are there additional accessories in the vehicle?" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e305 ">No</td>

            <td data-label="Appraisal Item Add-ons" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e308 ">—</td>

            <td data-label="Add-on Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e311 ">—</td>

          </tr>
        </tbody>
      </table>

## Appraisal Valuations

Each appraisal item has appraisal item provider valuation records generated separately. Admins can configure multiple market sources to fetch these vehicle valuations. Each valuation specifies three kinds of trade-in values to ensure precision and for better comparison.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e391">Appraisal Item Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e394">Valuation Provider Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e397">Average Condition Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e400">Rough Condition Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e403">Clean Condition Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Appraisal Item Record" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146420e391 ">APLI-001</td>

            <td data-label="Valuation Provider Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e394 ">Market Source 1</td>

            <td data-label="Average Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e397 ">$28,030</td>

            <td data-label="Rough Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e400 ">$27,025</td>

            <td data-label="Clean Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e403 ">$29,385</td>

          </tr>
          <tr class="">
            <td data-label="Valuation Provider Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e394 ">Market Source 2</td>

            <td data-label="Average Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e397 ">$28,700</td>

            <td data-label="Rough Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e400 ">$27,291</td>

            <td data-label="Clean Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e403 ">$29,025</td>

          </tr>
          <tr class="">
            <td data-label="Appraisal Item Record" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146420e391 ">APLI-002</td>

            <td data-label="Valuation Provider Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e394 ">Market Source 1</td>

            <td data-label="Average Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e397 ">$16,000</td>

            <td data-label="Rough Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e400 ">$17,800</td>

            <td data-label="Clean Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e403 ">$19,000</td>

          </tr>
          <tr class="">
            <td data-label="Valuation Provider Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e394 ">Market Source 2</td>

            <td data-label="Average Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e397 ">$17,000</td>

            <td data-label="Rough Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e400 ">$17,900</td>

            <td data-label="Clean Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e403 ">$19,800</td>

          </tr>
        </tbody>
      </table>

Sales reps can specify one of the values provided by the market sources or a custom based value on individual assessment as the initial value for an appraisal item. The initial value for APLI-001 is taken as $28,030 and for APLI-002 as $16,000 based on their average condition values provided by Market Source 1.

## Appraisal Adjustments

Sales reps can make adjustments based on customer asking values and vehicle inspections. They can create appraisal adjustment records for specific appraisal item records or for an appraisal record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e507">Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e510">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e513">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e516">Adjustment Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146420e519">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146420e507 ">APLI-001</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e510 ">Adjustment 1</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e513 ">Discount</td>

            <td data-label="Adjustment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e516 ">−$1,400</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e519 ">Approved</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e510 ">Adjustment 2</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e513 ">Markup</td>

            <td data-label="Adjustment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e516 ">$300</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e519 ">Approved</td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e507 ">APLI-002</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e510 ">Adjustment 1</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e513 ">Markup</td>

            <td data-label="Adjustment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e516 ">$2,000</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e519 ">Approved</td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e507 ">APL-020</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e510 ">Adjustment</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e513 ">Markup</td>

            <td data-label="Adjustment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e516 ">$5,000</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d146420e519 ">Approved</td>

          </tr>
        </tbody>
      </table>

## Appraisal Calculations

The final value of an appraisal item specifies the value calculated as the adjustment value added to the initial value for an item. Based on the valuations and adjustments created for the appraisal items, sales reps can derive these values for the appraisal item records.

   
| Record | Initial Value | Total Adjustment Value | Final Value |
| --- | --- | --- | --- |
| APLI-001 | $28,030 | −$1,400 + $300 = −$1,100 | $28,030 - $1,100 = $26,930 |
| APLI-002 | $16,000 | $2,000 | $16,000 + $2,000 = $18,000 |

The final value of all appraisal items can be summed up to derive the total item final value. The final appraisal value sums up the total item final value and the total adjustment value of an appraisal. The total adjustment value of an appraisal considers only the adjustment records related to an appraisal record and not to the individual appraisal items. Based on the values derived from the appraisal item records, sales reps can derive these values for an appraisal record.

   
| Record | Total Item Final Value | Total Adjustment Value | Final Appraisal Value |
| --- | --- | --- | --- |
| APL-020 | $26,930 + $14,000 = $40,930 | $5,000 | $40,930 + $5,000 = $45,930 |