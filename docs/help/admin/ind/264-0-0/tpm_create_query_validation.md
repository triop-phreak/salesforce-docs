---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d03239d6d749f6a1bd6c7897c1b66a2f85d975e59993cddd4c5ca0c3cf64e8ad
title: Create a Query Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_query_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f81361f92ace7b606f99d251756be33221c41097268a93387329800df074b2d8
description: To perform user input validations and route the appropriate error messages to the specified component if the configured business rule is violated, create query validation.
products:
  - Consumer Goods
release: "264"
---
# Create a Query Validation

To perform user input validations and route the appropriate error messages to the specified component if the configured business rule is violated, create query validation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111259e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111259e66 ">To create a query validation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111259e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types.**
2. For Query Validations, click **Manage Records**.
3. Click **New**.
4. Add a label.
5. Select a query definition.
6. To run the validation in a sequence, enter a unique number as order.
    
    This field ensures the order to execute validations. When the system detects an error, the execution stops, and an error message appears.
7. To define a source, select the data type for the output of the source query, select a query UI, and then select a condition.
8. To define a target, select the data type for the output of the target query and select a query UI.
9. To enter a source error message, select **Is Source Custom Label**, and enter a source error message.
10. To enter a target error message, select **Is Target Custom Label**, and enter a target error message.
11. Save your changes.