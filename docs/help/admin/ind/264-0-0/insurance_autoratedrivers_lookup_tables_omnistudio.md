---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3ee3cf0f523e715f0412d34fe6fd54835006381997c60dae0bb00011f0027c9
title: autoRateDrivers Lookup Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratedrivers_lookup_tables_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratedrivers_lookup_tables_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecfa24814659a7c3151b2bb46ffcd11c4af75d9ab3e6b6e4c53ffb420681025f
description: The autoRateDrivers expression set uses lookup tables to identify drivers.
products:
  - Insurance
release: "264"
---
# autoRateDrivers Lookup Tables

The autoRateDrivers expression set uses lookup tables to identify drivers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255430e36">
              <p style="margin-bottom:0;">Lookup Table Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255430e42">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e36 ">
              <p style="margin-bottom:0;">autoDriverClass</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e42 ">
              <p>Handles a combination of characteristics of drivers
                as entered by customers:</p>
              <ul>
                <li>
                  <p>Years experience</p>
                </li>

                <li>
                  <p>Gender</p>
                </li>

                <li>
                  <p>Marital Status</p>
                </li>

                <li>
                  <p>Good Student</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">Takes inputs that vary per characteristic. These
                inputs are outputs of other lookup tables. Returns
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e36 ">
              <p style="margin-bottom:0;">autoDriverGoodStudent</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e42 ">
              <p>Handles the GPA of a student driver entered by a
                customer.</p>
              <p style="margin-bottom:0;">Takes a numeric value. Returns a Y or N value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e36 ">
              <p style="margin-bottom:0;">autoDriverPoints</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e42 ">
              <p>Handles the points on the driver's record, entered
                by a customer.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a number of
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e36 ">
              <p style="margin-bottom:0;">autoDriverSafe</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e42 ">
              <p>Handles user data about whether a driver is rated as
                safe.</p>
              <p style="margin-bottom:0;">Takes a Y or N input. Returns a number of percentage
                outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e36 ">
              <p style="margin-bottom:0;">autoSafeDriver</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255430e42 ">
              <p>Handles data about a driver's safety record.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a Y or N output.</p>
            </td>

          </tr>
        </tbody>
      </table>