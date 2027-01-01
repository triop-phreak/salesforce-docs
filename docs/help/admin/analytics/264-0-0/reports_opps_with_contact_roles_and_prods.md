---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28471d25d6f3bba9f87968af7d224d156263675f536cd4096b34849ba947492
title: Opportunities with Contact Roles and Products Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_contact_roles_and_prods.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_contact_roles_and_prods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c94d8e902e42ab5ad41ec5683c744a21d1abcb72663e03a15c71875bcd4c103f
description: View information about the contacts and opportunities associated with a selected product. You must select a product to filter results by when you run the report. This report isn’t supported in Lightning Experience. In Lightning Experience, select a different report type.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Contact Roles and Products Report

View information about the contacts and opportunities associated with a selected product. You must select a product to filter results by when you run the report. This report isn’t supported in Lightning Experience. In Lightning Experience, select a different report type.

The default settings for this report are as follows.

Format

Tabular

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37287e60">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37287e63">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Opportunity: Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Product Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Product Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Opportunity Owner Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Owner</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Account: General Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Account Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Contact Role: General</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Title</samp>
                  </li>

                  <li>
                    <samp class="parmname">First Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Last Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Contact Role: Phone/Fax/Email</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Phone</samp>
                  </li>

                  <li>
                    <samp class="parmname">Email</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e60 ">Contact Role: Address</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d37287e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Mailing Street</samp>
                  </li>

                  <li>
                    <samp class="parmname">Mailing City</samp>
                  </li>

                  <li>
                    <samp class="parmname">Mailing State/Province</samp>
                  </li>

                  <li>
                    <samp class="parmname">Mailing ZIP/Postal Code</samp>
                  </li>

                  <li>
                    <samp class="parmname">Mailing Country</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")