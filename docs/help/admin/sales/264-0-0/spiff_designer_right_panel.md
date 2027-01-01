---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9067cbd14f9c3f061f2b2bf2ed4a79df1c1e5cdc5ed5ead9a10b438e1e4d2beb
title: Right Panel in Designer UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_designer_right_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_designer_right_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c97d6665b1ae99f528c5aa2db8625cf9b4463336cb960a09d00770d99732d9be
description: When you work in worksheets, datasheets, lookup tables, or range tables in the Plans tab in Salesforce Spiff Designer, the right panel shows important information related to the rule or calculation you’re currently working on.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Right Panel in Designer UI

When you work in worksheets, datasheets, lookup tables, or range tables in the Plans tab in Salesforce Spiff Designer, the right panel shows important information related to the rule or calculation you’re currently working on.

The right panel shows these tabs, depending on the selected rule or calculation you’re working on.

![The right panel in Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel.png)

- The Settings tab (1) contains the payout rule or calculation details and settings. The available options change depending on the part of the plan you’re viewing.
- The Dependents/Precedents tab (2) shows where the rule or calculation is used and referenced.
- The Function Library tab (3) lists all Spiff’s available functions.
- The Version History tab (4) shows the version history of the rule or calculation.

#### See Also

- [Currency in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_currency.htm&release=264.0.0&type=5 "If your company pays commission in multiple currencies, you can define a primary company currency in Salesforce Spiff and individual reps can specify a preferred currency. To do any calculations with currency amounts, convert amounts to the same currency first. Calculate all rules in the same currency.")
- [Handle Null Values for Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_null.htm&release=264.0.0&type=5 "Sometimes when you sync or import data in Salesforce Spiff, fields contain a null value. When Spiff calculates commissions, null values can cause issues because Spiff expects a value for a field, even if the value is zero. To handle null values with imported data, apply a default value for the field in all plans and rules. To handle null values for a specific rule or plan, first create a field on the rule or plan and then specify null handling for that field.")
- [Capture Trace View in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_trace.htm&release=264.0.0&type=5 "Admins and reps in Salesforce Spiff can visualize how metrics, rule totals, and deal amounts are calculated in statements. In trace view, also called Capture Trace, users can click into a highlighted item and view more details. Tracing calculations in Spiff helps you debug calculations, test new calculations, provide transparency, or conduct an audit. Admins can turn off trace for some items in Designer.")

## Settings Tab

The options on the Settings tab in the Salesforce Spiff Designer right panel vary depending on what you’re working on.

### Settings for a Calculated Field

![Available settings for displaying calculations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_calculation_display_settings_panel.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:80%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52227e127">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52227e130">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Display Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">
                  <p>How the calculation name appears in the rep statement and in reports.
                  </p>
                  <p>A display name is different from an API name, which is the
                    field’s system name that must be unique and can’t contain spaces
                    or certain special characters. A display name is human-readable
                    and can contain spaces, numbers, emoji, and special characters,
                    and doesn’t have to be unique. A display can’t be blank, but you
                    can use a hyphen character (<code>-</code>) for a minimal
                    value that’s almost blank.</p>
                  <p style="margin-bottom:0;">If you update an API name,
                    Spiff also updates the display name if you leave the default
                    display name unmodified. If you modify a display name so that it
                    no longer matches the API name, any subsequent changes to the
                    API name don’t update the display name.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The object that the calculated field belongs to. The calculation applies only to records from the selected object. This option is available only for a calculated field in a datasheet.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Create Payout Rule</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">
                  <p>Options for creating a payout rule from the calculated field,
                    including its name, the plan the rule belongs to, the effective
                    dates, and What-If? or ghost rule status. </p>
                  <p>If the field isn’t a
                    payout calculation already, click <strong class="uicontrol">Create</strong>
                    when you’re finished. If the field is a payout calculation
                    already, these other options are available. </p>
                  <ul>
                    <li>Adding the payout rule to additional plans</li>

                    <li>Removing the rule from a plan</li>

                    <li>Changing the rule to a ghost rule or What-If? rule</li>

                    <li>Setting effective dates</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Display Format</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">How the output of the calculation appears on the rep statement and in reports. Options include currency, date, number, and percent. The display format is required for the calculation output to appear on the rep statement.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Precision</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The number of decimal places shown for the calculated value. This
                  option is available when the display format is currency, number, or
                  percent. Enter a whole number between 0 and 12. If you enter a
                  number greater than 12, Spiff changes the value to 12.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Convert to Currency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The field is a currency value. For information about currency values, see <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_currency.htm&amp;release=264.0.0&amp;type=5" title="If your company pays commission in multiple currencies, you can define a primary company currency in Salesforce Spiff and individual reps can specify a preferred currency. To do any calculations with currency amounts, convert amounts to the same currency first. Calculate all rules in the same currency.">Currency in Salesforce Spiff</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Convert to Another Currency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The field’s value can be converted to a different currency. This option is available only when you turn on Convert to Currency first.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Apply Default Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The default value to use for this field before the calculated value is applied.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Available on Statements</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The calculation can appear in a rep statement and in the Obligations view on a rep statement. By default, this option is turned on.
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Capture Trace</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">
                  <p>A rep or admin can trace through the calculation on the statement for
                    this field or for any variable that the field references. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_trace.htm&amp;release=264.0.0&amp;type=5" title="Admins and reps in Salesforce Spiff can visualize how metrics, rule totals, and deal amounts are calculated in statements. In trace view, also called Capture Trace, users can click into a highlighted item and view more details. Tracing calculations in Spiff helps you debug calculations, test new calculations, provide transparency, or conduct an audit. Admins can turn off trace for some items in Designer.">Capture Trace View in Salesforce Spiff</a>. </p>
                  <p>When you turn off
                    Capture Trace, the field isn’t available in these locations,
                    even if the Available on Statements option is turned on.</p>
                  <ul>
                    <li>The Obligations view of a statement</li>

                    <li>Statement exports</li>

                    <li>Spiff reports</li>

                    <li>Spiff report exports</li>

                    <li>Expense reports</li>

                  </ul>
                  <p>If the field where Capture Trace is turned off references other fields, the referenced fields aren’t available in these locations, either.</p>
                  <p style="margin-bottom:0;">If other fields reference the field where Capture Trace is turned off, the other fields remain available in these locations. Only the field where Capture Trace is turned off isn’t available.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Commission Estimator</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">An on-the-fly estimate is available for keeping sales reps motivated to close the deal. As the quote is created or changed, the estimator runs those inputs through the commission plans created in Spiff. Then, the estimator shows the rep the updated projected commission amounts. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_estimator.htm&amp;release=264.0.0&amp;type=5" title="Use the Salesforce Spiff Commission Estimator managed package in apps for quotes and opportunities. Create real-time calculations for estimating any rep’s potential commission and quota attainment as they create and modify quotes or opportunities in Salesforce.">Salesforce Spiff Commission Estimator</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Accumulated</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">The field’s value accumulates over a specified set of records. Sorting the records by date ‌provides a running total for the designated period. Use this option in conjunction with a marginal payout function. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_accumulated_variable.htm&amp;release=264.0.0&amp;type=5" title="An accumulated variable is like a running total, where Salesforce Spiff sums a field or value within a sorted data filter and returns a cumulative value up to a current record. An accumulated variable helps you quickly sum multiple values with fewer calculations.">Accumulated Variables in Salesforce Spiff</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e127 ">Advanced</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52227e130 ">For Spiff internal use only.</td>

              </tr>
            </tbody>
          </table>

## Dependents or Precedents Tab

The Dependents or Precedents tab shows where a rule or calculation is used.

By default, the tab shows the rule’s or calculation’s direct dependents or precedents.

![Showing direct precedents](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel_direct_precedents.png)

To show all dependents or precedents instead, including other rules or calculations used within the current rule or calculation, use the dropdown menu.

![Showing all precedents](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel_all_precedents.png)

## Function Library Tab

The Function Library tab provides a list of all functions that are available to use in Designer.

Search the list, or browse by topic.

Clicking a function shows a description, syntax, and examples.

![Function description in Function Library tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel_function_description.png)

## Version History Tab

The Version History tab tracks the change history of calculations, data filters, range tables, and lookup tables. Track changes for specific formulas in datasheets and worksheets. Add notes, or generate an AI explanation of a formula with Spiff Assistant.

The tab contains cards with a timestamp for each change in the formula and the user who made the change (1), with the active version at the top.

![Version History tab in the right panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel_version_history.png)

These options are available on the Version History tab.

- Search version history by syntax or keyword (2).
- Filter version history by date range (3).
- Download version history as a .csv file (4), which includes the user, timestamp, and formula used for each version.
- To copy the formula used with a version, click the three dots when hovering over a card and select **Copy Syntax**.
- To compare the logic for the selected version and the previous version, click the three dots when hovering over a card and select **View Diff**.
- To leave on a comment on a selected version, click the three dots when hovering over a card and select **Add Comment**. To tag individual users, enter the @ character first.
- To see more information about a specific formula, click the three dots when hovering over the formula and select **Explain Formula**.
    
    ![Explaining a formula on the Version History tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_right_panel_version_history_formula.png)