---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fd3d7651c282bc1610b94dfacf88cb5903d06ab47c4473e962bbf93cc212cf7
title: Filter Operators Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/filter_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.filter_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94cdadfaa83044eb6da60bf2aa8854aff47883541eab59d8d490fb5d8575181e
description: The operator in a filter is like the verb in a sentence. Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on list views, reports, dashboards, and some custom fields.
products:
  - Cross Cloud
release: "264"
---
# Filter Operators Reference

The operator in a filter is like the verb in a sentence. Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on list views, reports, dashboards, and some custom fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.42857142857143%">
          <col style="width:82.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77174e38">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77174e41">Uses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">equals</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use for an exact match. For example, “Created equals today.”</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">less than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use for results that are less than the value you enter. For example, “Quota
              less than 20000” returns records where the quota field ranges from 0 to
              19,999.99.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">greater than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use when you want results that exceed the value you enter. For example, “Quota
              greater than 20000” returns records where the quota amount begins at
              20,000.01.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">less or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use for results that match or are less than the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">greater or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use for results that match or exceed the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">not equal to</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">
              <p>Shows results that don’t have the value that you enter. This operator is useful
                for eliminating empty fields. For example, “Email not equal to &lt;blank&gt;.”</p>
              <p style="margin-bottom:0;">If
                evaluating more than one value, none of the specified values can exist on the
                record. For example, if you specify <samp class="parmname">not equal to</samp> A &amp; C,
                only records where the value is neither A nor C are returned.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">contains</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use for fields that include your search string, but sometimes also include
              other information. For example, “Account contains California” finds California
              Travel, California Pro Shop, and Surf California. Keep in mind that if you enter a
              short search string, it can match a longer word. For example, “Account contains pro”
              finds California Pro Shop and Promotions Corporation. This operator isn’t
              case-sensitive except when it's used in roll-up summary (RSF) field filters. For
              example, you have this filter criteria for an RSF field: Opportunity name contains
              widgets. The query that creates the RSF field value only returns records with a name
              value that contains widgets. Records with name values that contain Widgets or
              WIDGETS aren’t included.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">does not contain</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">
              <p>Eliminates records that don’t contain the value you enter. For example,
                “Mailing Address Line 2 does not contain P. O. Box.” </p>
              <p>When specifying filter
                criteria on roll-up summary fields, <samp class="parmname">does not contain</samp> uses
                “or” logic on comma-separated values. On list views, reports, and dashboards,
                <samp class="parmname">does not contain</samp> uses “and” logic.
              </p>
              <p style="margin-bottom:0;"> This operator
                isn’t case-sensitive except when it's used in roll-up summary (RSF) field
                filters.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">starts with</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Use when you know what your value starts with, but not the exact text. This
              operator is a narrower search term than “contains.” For example, if you enter
              “Account starts with California,” you find California Travel and California Pro
              Shop, but not Surf California.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">includes</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">
              <p>Available when you choose a multi-select picklist as the selected field. Use
                this operator to find records that include one or more of the values that you
                enter.</p>
              <p style="margin-bottom:0;">For example, if you enter “Interests includes hockey, football,
                baseball,” you find records that have only hockey selected, and records that have
                two or three of the values entered. Results don’t include partial matches of
                values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">excludes</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">
              <p>Available when you choose a multi-select picklist as the selected field. Use
                this operator to find records that don’t contain any values that match the ones
                entered.</p>
              <p>For example, if you enter “Interests exclude wine, golf,” your report
                lists records that contain any other values from that picklist, including values
                that are blank. Results don’t include partial matches of values.</p>
              <p style="margin-bottom:0;">Enter
                values on separate lines.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">between</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">
              <p>Available for dashboard filters only. Use to filter on ranges of values. For
                each range, the filter returns results that are greater than or equal to the minimum
                value and less than the maximum value.</p>
              <p style="margin-bottom:0;"><span id="filter_operators__BetweenOperatorExample"><a name="filter_operators__BetweenOperatorExample"><!-- --></a>For
                  example, if you enter “Number of Employees from 100 through 500,” your results
                  include accounts with 100 employees up to those with 499 employees. Accounts
                  with 500 employees aren’t included in the results.</span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e38 ">within</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d77174e41 ">Available when you create list views based on a geolocation custom field. Shows
              results that are within the specified radius from a fixed latitude and longitude.
              For example, if you enter “Warehouse location within 50 miles 37.775°
              –122.418°,” your list view includes all warehouses within a 50–mile
              radius of San Francisco, California.</td>

          </tr>
        </tbody>
      </table>