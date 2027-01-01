---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c4eeb41afdae8f1aa7b647bb1abb00736b7281fdc5524f21669203654113a2
title: Supported Data Types in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_supported_data_types_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_supported_data_types_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5af2360f478050690597c08ad52ea53173451136bedfa21d26b8a465c796e77
description: Expression set versions support resources of specific data types. A resource’s data type determines the operators that can be used with the resource.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supported Data Types in Expression Sets

Expression set versions support resources of specific data types. A resource’s data type determines the operators that can be used with the resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Here are the data types available to you to create resources from Resource Manager in Expression Set Builder, and the operators that you can use for each of the data types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19775e72">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19775e75">Supported Operators</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Text</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Number</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less Than or Equal</li>

                <li>Greater Than</li>

                <li>Greater Than or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Percent</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less Than or Equal</li>

                <li>Greater Than</li>

                <li>Greater Than or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Currency</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less Than or Equal</li>

                <li>Greater Than</li>

                <li>Greater Than or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Date</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less Than or Equal</li>

                <li>Greater Than</li>

                <li>Greater Than or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Date &amp; Time</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e72 ">Boolean</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d19775e75 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note For decision tables that are used in expression set versions, table columns with these additional data types are also supported: Autonumber, Checkbox, Picklist, Lookup, Master-Detail, Email, and URL. When you use decision tables with these data types in an expression set version, the values are converted to the Text data type.