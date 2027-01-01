---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 273cb2ce71cc2bd3119668951c0389411fee95456730a6ba472fdf422ae54084
title: Customize Picklist Values for Financial Assistance Program Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_picklist_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_picklist_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5c29fc2c7b7d0fefcd231047c3c58fbab01069e882acf07749571f63ff77c11
description: To make it easier for patient services representatives to choose the appropriate options, customize the picklist values for fields in Financial Assistance Program objects.
products:
  - Life Sciences
release: "264"
---
# Customize Picklist Values for Financial Assistance Program Fields

To make it easier for patient services representatives to choose the appropriate options, customize the picklist values for fields in Financial Assistance Program objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129808e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e66 ">To edit the objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

You must include picklist values for these objects and their fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129808e109">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129808e112">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129808e115">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e109 ">Benefit</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e112 ">Enrollee Limit Frequency</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e115 ">
              <ul>
                <li>Monthly</li>

                <li>Yearly</li>

                <li>Quarterly</li>

                <li>On Demand</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e109 ">Program Recommendation Rule</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e112 ">Rule Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e115 ">
              <ul>
                <li>Eligibility</li>

                <li>Recommendation</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e109 ">Program</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e112 ">Program Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e115 ">
              <ul>
                <li>copay</li>

                <li>Patient Assistance Program</li>

                <li>Quick Start</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d129808e109 ">Medication Request</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e112 ">Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e115 ">
              <ul>
                <li>Proposal</li>

                <li>Plan</li>

                <li>Order</li>

                <li>Original Order</li>

                <li>Option</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e112 ">Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d129808e115 ">
              <ul>
                <li>Active</li>

                <li>OnHold</li>

                <li>Canceled</li>

                <li>Completed</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Object Manager, enter Benefit, and select **Benefit**.
2. On the Fields and Relationships tab, select **Enrollee Limit Frequency** .
3. In the Enrollee Limit Picklist Values section, click **New**.
4. Enter Monthly, Yearly, Quarterly, On Demand in a single line.
5. Save your changes.
6. To add picklist values to the fields on other objects as listed in the table, repeat these steps.

#### See Also

- [_Salesforce Traihead_: Get Started with Picklists](https://trailhead.salesforce.com/content/learn/modules/picklist_admin/picklist_admin_start)