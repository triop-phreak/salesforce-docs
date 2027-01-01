---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f795f9e28c2ccd565e0731c3dcf7a5cdeeeaa80dd1b55f160624875c238a593
title: Opportunities with Contact Roles Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_contact_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_contact_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783836258845f369ff09ee453efad0f3c9973cfe9ba703b368692d25f86c8b8f
description: View information about the contacts associated with your opportunities, including name, title, and role.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Contact Roles Report

View information about the contacts associated with your opportunities, including name, title, and role.

The default settings for this report are:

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29346e60">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29346e63">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Opportunity Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Opportunity Owner Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Owner</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Account: General Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
                <ul>
                  <li>
                    <samp class="parmname">Account Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Contact Role: General Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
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
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Contact Role: Phone/Fax/Email</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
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
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e60 ">Contact Role: Address</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d29346e63 ">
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