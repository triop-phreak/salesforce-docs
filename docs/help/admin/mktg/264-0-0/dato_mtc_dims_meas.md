---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b51fda843adad25c2236cc9506b9ded198b3b1bd151b1169c5d4f3776e4c555
title: Dimensions and Measurements in the Media Transparency Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mtc_dims_meas.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mtc_dims_meas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2cd84f4438293adf071fb41e251b0a956fa6f21e7e6527724cde0138e60ce7
description: View a list of the available dimensions and measurements in the Media Transparency Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Dimensions and Measurements in the Media Transparency Center

View a list of the available dimensions and measurements in the Media Transparency Center.

Here are the Dimensions and Measurements available within the Media Transparency Center.

## Dimensions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e46">Dimension Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e49">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e52">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">A unique identification for the specific IO</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The name that will help describe and identify the IO in Marketing Cloud
              Intelligence</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Cost Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">
              <p>Can be one of the following types which will define how Recalculated Cost (see
                further down) will be calculated for the relevant IO items (see below):</p>
              <ul>
                <li>CPM</li>

                <li>CPC</li>

                <li>CPCV</li>

                <li>CPE</li>

                <li>CPV</li>

                <li>VCPM</li>

                <li>CPA</li>

                <li>dCPM</li>

                <li>dCPC</li>

                <li>FLAT</li>

              </ul>
              <p>This list can also contain custom cost types as defined in the workspace Settings
                &gt; Media Transparency Center &gt; Custom Cost Types</p>
              <p>The following formula can be used in as part of the mapping process in order to
                match a cost type to the preset ones in Marketing Cloud Intelligence:</p>
              <p>IF(csv['RATE_TYPE'] == "Flat Rate","FLAT",csv['RATE_TYPE'])</p>
              <p>Where:</p>
              <ul>
                <li>RATE_TYPE: is the name of the field in your file.</li>

                <li>"Flat Rate": is how it appears in your file.</li>

                <li>"FLAT": is the Marketing Cloud Intelligence value to convert to.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Start Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The start date of the IO. The calculations defined by this IO will be relevant
              for delivery data after this date.</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO End Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The end date of the IO. The calculations defined by this IO will be relevant
              for delivery data before this date.</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Target Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">
              <p>Can be one of the following types which will define the target for the IO in the
                Margin Adjustment tab.</p>
              <ul>
                <li>CPM</li>

                <li>CPC</li>

                <li>CPA</li>

              </ul>
              <p style="margin-bottom:0;">This list can also contain custom target types as defined in the workspace
                Settings &gt; Media Transparency Center &gt; Custom Target Types</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Target Value</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The target value that will be used to measure the actual value against in the
              Margin Adjustment tab for an IO.</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The rate that will be used for most cost types calculations (as described
              above)</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Capped Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The planned budget for this IO</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Group Capped Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">An IO Group planned budget, separate from the IO capping. </td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Booked Units</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The booked units for this IO — the amount of booked impressions for a CPM based
              IO</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Fixed Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">The fixed cost that will be used for Flat cost type calculation only.</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Margin Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">
              <p>The margin that will be used on top of the recalculated cost.</p>
              <p style="margin-bottom:0;">Note: When Margin Rate is uploaded as part of a TotalConnect Data Stream, it must
                be a numeric value between 0 and 1. For example to apply a 10% margin the uploaded
                value should be 0.1.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">IO Custom Attribute 1,2,...,60</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">These additional attributes can contain any additional information to group and
              filter the IOs.</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">Conversion Tag Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">List of Conversion Tag Keys which if set will define the conversions that will
              attributed to the IO, this will be used to calculate cost for CPA IOs</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e46 ">Items</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e49 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e52 ">List of Media Buy Keys or Campaign and Site Keys that will define the delivery
              data that will be attributed to this IO</td>

          </tr>
        </tbody>
      </table>

## Measurements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e364">Measurement Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e367">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e370">
              <p>Aggregation</p>
              <p style="margin-bottom:0;">Function</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86311e379">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Actualized Cost (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">The sum of the IO Actualized cost up until the row’s date.</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> Actualized Cost </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>IO Share of Total * IO Actualized Cost (Accumulative) will give the assumed
                actual cost of the delivery item.</p>
              <p>Calculation:</p>
              <p>IO Actualized Cost * (Recalculated cost/Recalculated Cost (total))</p>
              <p>If the IO has a FLAT rate the calculation will be:</p>
              <p>IO Actualized Cost * (Impression/Impressions (total))</p>
              <p>In other words, if there are no Impressions the value will be "0"</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates, IO items (Media Buy, Site, Campaign)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Actualized Cost By Day</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The daily cost up to the point where the IO Capped Cost was reached. On the
                specific day when that happened it will contain the remaining budget up to the
                capped cost. On the next days, the measurement will contain zero cost.</p>
              <p>The idea behind this metric is to show the IO’s total cost up to a given day.</p>
              <p>The formula behind this measurement is:</p>
              <p>Recalculated Cost - Recalculated Cost (Accumulative) + Actualized Cost
                (Accumulative)</p>
              <p>Returns 0 if the calculation results in a negative value.</p>
              <p style="margin-bottom:0;">Can be used with: IO Dimensions, Dates, IO items (Media Buy, Site, Campaign)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Group Actualized Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>IO Group Share of Total * IO Group Actualized Cost (Accumulative)</p>
              <p>gives the assumed actual cost of the delivery item when looking at the IO group
                level.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, delivery entities, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Group Actualized Cost (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The sum of the IO Group’s Actualized cost up until the row’s date.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Group Actualized Cost (Total) - </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">The total of IO Group Actualized Cost. Used for calculations</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Booked Units</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Number</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>Always includes the booked units as defined on the IO</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates, IO items (Media Buy, Site, Campaign)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Booked Units (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Number</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The IO Booked Units, divided by the amount of days between IO Start Date and IO
                End Date, multiplied by the amount of elapsed days from IO Start Day to a given
                day.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Capped Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>Always includes the capped cost as defined on the IO.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Group Capped Cost </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>Always includes the group capped cost as defined on the IO level, at the IO Group
                Capped Cost field. This is a separate value from the IO capped cost, meaning it
                will not sum up the IO capped Costs, but apply a separate capping at the IO Group
                level.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO days</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Number </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">MIN </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">Total amount of days between the IO start date and end date</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Expected Cost (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The IO Capped Cost, divided by the amount of days between IO Start Date and IO
                End Date, multiplied by the amount of elapsed days from IO start day to a given
                day.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Expected Cost (Daily)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">Is calculated as [Capped Cost]/ [IO Days]</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Margin Rate (Daily)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Number</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">AVG</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">The IO’s Daily Margin as set in the Margin Adjustment tab</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Media Cost Margin</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> SUM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The margin per media buy, data uploaded by the user.</p>
              <p>When this data is mapped the recalculated cost is calculated -</p>
              <p style="margin-bottom:0;">cost/(1- IO Margin Rate) + Media Buy Margin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Total Margin</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> SUM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">Is calculated- [Media Buy Margin (currency) + IO Margin Rate
              (currency)]/recalculated cost (no margin)</td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Media Cost (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The sum of the Media Cost up until the row’s date.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Group Media Cost (Accumulative) </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The sum of the IO Group’s Media Cost cost up until the row’s date.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Recalculated Cost (no margin) </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">SUM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The IO Recalculated Cost without the addition of the margin. Depends on the cost
                type that was defined in the IO Cost Type (see above) and is calculated for the
                relevant IO items:</p>
              <ul>
                <li>CPM: IO Rate * Impressions / 1000</li>

                <li>CPC: IO Rate * Clicks</li>

                <li>CPA: IO Rate * Conversions (from the conversion tags defined in the IO)</li>

                <li>CPCV: IO Rate * Video Fully Played</li>

                <li>CPE: IO Rate * Social Total Engagements</li>

                <li>VCPM: IO Rate * Viewed IAB Impressions / 1000</li>

                <li>CPV: IO Rate * Video Views</li>

                <li>dCPM: Media Cost / ( 1- IO Margin Rate )</li>

                <li>dCPC: Media Cost / ( 1 - IO Margin Rate )</li>

                <li>FLAT: will show no value</li>

              </ul>
              <p>If a value exists in the IO Margin field, this Margin will be added to the above
                calculated cost.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, IO items (Media Buy, Site, Campaign), Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Recalculated Cost </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> SUM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The IO Recalculated Cost (No Margin) including the margin:</p>
              <p style="margin-bottom:0;">IO Recalculated Cost (No Margin) / (1 - Margin)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Recalculated Cost (Accumulative)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 ">Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 ">LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The sum of the IO Recalculated cost from the IO’s start date, up until the
                current row’s date or the IO’s end date.</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Group Recalculated Cost (Accumulative) </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> LIFETIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The sum of the IO Group Recalculated cost up until the row’s date</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Group Recalculated Cost (Total)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p style="margin-bottom:0;">The total of the IO Group Recalculated Cost (Accumulative). Used for
                calculations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 ">IO Remaining Budget</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> Currency</td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>The IO's remaining budget for a given point in time.</p>
              <p>The formula behind this measurement is:</p>
              <p>IO Capped Cost - Actualized Cost (Accumulative)</p>
              <p style="margin-bottom:0;">Can be used with: IO dimensions, Dates</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Share Of Total</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">
              <p>Recalculated Cost of the Table Item (each row) / IO Recalculated Cost (Total)</p>
              <p>For FLAT rate:</p>
              <p style="margin-bottom:0;">Impressions for the Delivery Unit/ Total Impression of the IO</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Measurement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e364 "> IO Group Share Of Total</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e367 "> </td>

            <td data-label="Aggregation Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e370 "> </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86311e379 ">Recalculated Cost of the item/IO Group Recalculated Cost (Total)</td>

          </tr>
        </tbody>
      </table>