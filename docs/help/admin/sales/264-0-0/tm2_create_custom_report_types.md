---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44062ce5e2d84e819c1c9e3436a58a8c8e30ff74441be7d04eb9711a8509826b
title: Preparing Sales Management for Territory Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_create_custom_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_create_custom_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09e798a1567fa4d15b46f6120a48f638fcea49d28fa790f39a540757e5ef4abd
description: Unlock details about assignments for territories, accounts, opportunities, leads, and users when you create custom report types for Sales Territories. And help managers and other stakeholders identify territories without assignments or assignment rules.
products:
  - Sales Cloud
release: "264"
---
# Preparing Sales Management for Territory Reporting

Unlock details about assignments for territories, accounts, opportunities, leads, and users when you create custom report types for Sales Territories. And help managers and other stakeholders identify territories without assignments or assignment rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Determine which custom report types can help your sales teams gain insight into the performance of their territories. Then from Setup, create those custom report types.

## For Territories

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.41592920353982%">
          <col style="width:17.699115044247787%">
          <col style="width:18.584070796460175%">
          <col style="width:42.30088495575221%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e83">Report Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e86">A (Primary Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e89">B (Related Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e92">C (Related Object) and Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e83 ">Territories with assigned accounts</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e86 ">Territory Models </td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e89 ">Territories</td>

            <td data-label="C (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e92 ">Territory-Assigned Records</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e83 ">Territories without assigned accounts</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e86 ">Territory Models </td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e89 ">Territories</td>

            <td data-label="C (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e92 ">
              <p>Territory-Assigned Records</p>
              <p style="margin-bottom:0;">Select <strong class="uicontrol">“B” records may or may not have related
                  “C” records</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e83 ">Territories with assigned users</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e86 ">Territory Models</td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e89 ">Territories</td>

            <td data-label="C (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e92 ">Users</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e83 ">Territories without assigned users</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e86 ">Territory Models</td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e89 ">Territories</td>

            <td data-label="C (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e92 ">
              <p>Users</p>
              <p style="margin-bottom:0;">Select <strong class="uicontrol">“B” records may or may not have related “C”
                  records</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## For Territory Assignment Rules

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.19548872180451%">
          <col style="width:15.037593984962406%">
          <col style="width:15.789473684210526%">
          <col style="width:15.037593984962406%">
          <col style="width:35.93984962406015%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e198">Report Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e201">A (Primary Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e204">B (Related Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e207">C (Related Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e210">D (Related Object) and Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e198 ">Territories with assignment rules</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e201 ">Territory Models</td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e204 ">Territories</td>

            <td data-label="C (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e207 ">Object Territory Assignment Rules</td>

            <td data-label="D (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e210 ">Object Territory Assignment Rule Items</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e198 ">Territories without assignment rules</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e201 ">Territory Models</td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e204 ">Territories</td>

            <td data-label="C (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e207 ">Object Territory Assignment Rules</td>

            <td data-label="D (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e210 ">
              <p>Object Territory Assignment Rule Items</p>
              <p style="margin-bottom:0;">Select <strong class="uicontrol">“B” records may or may not
                  have related “C” records</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## For Accounts

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.910064239828696%">
          <col style="width:21.413276231263385%">
          <col style="width:52.67665952890792%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e281">Report Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e284">A (Primary Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e287">B (Related Object) and Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e281 ">Account activities in territories</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e284 ">Accounts</td>

            <td data-label="B (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e287 ">
              <p>Activities</p>
              <p>Select <strong class="uicontrol">“A” records may or may not have related “B”
                  records</strong>.</p>
              <p style="margin-bottom:0;">Filter report by My Territories’ Opportunities or My Territory
                Team’s Opportunities.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e281 ">Accounts assigned to territories</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e284 ">Accounts</td>

            <td data-label="B (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e287 ">Territories</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e281 ">Accounts not assigned to territories</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e284 ">Accounts</td>

            <td data-label="B (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e287 ">
              <p>Territories</p>
              <p style="margin-bottom:0;">Select <strong class="uicontrol">“A” records may or may not have related “B”
                  records</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## For Opportunities and Leads

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.910064239828696%">
          <col style="width:21.413276231263385%">
          <col style="width:52.67665952890792%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e366">Report Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e369">A (Primary Object) and Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e372">B (Related Object)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e366 ">Opportunities assigned to territories</td>

            <td data-label="A (Primary Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e369 ">
              <p>Opportunities</p>
              <p style="margin-bottom:0;">Filter report by Territory Name does not equal null.</p>
            </td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e372 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e366 ">Opportunities not assigned to territories</td>

            <td data-label="A (Primary Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e369 ">
              <p>Opportunities</p>
              <p style="margin-bottom:0;">Filter report by Territory Name equals null.</p>
            </td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e372 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e366 ">Leads assigned to territories</td>

            <td data-label="A (Primary Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e369 ">Leads</td>

            <td data-label="B (Related Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e372 ">Territories</td>

          </tr>
        </tbody>
      </table>

## For Users

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.910064239828696%">
          <col style="width:21.413276231263385%">
          <col style="width:52.67665952890792%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e442">Report Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e445">A (Primary Object)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43494e448">B (Related Object) and Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e442 ">Users assigned to territories</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e445 ">Users</td>

            <td data-label="B (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e448 ">Territories</td>

          </tr>
          <tr class="">
            <td data-label="Report Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e442 ">Users not assigned to territories</td>

            <td data-label="A (Primary Object)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e445 ">Users</td>

            <td data-label="B (Related Object) and Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d43494e448 ">
              <p>Territories</p>
              <p style="margin-bottom:0;">Select <strong class="uicontrol">“A” records may or may not have related “B”
                  records</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Pipeline Forecasts Reports](https://help.salesforce.com/s/articleView?id=sales.forecasts3_reports_using.htm&type=5&language=en_US)