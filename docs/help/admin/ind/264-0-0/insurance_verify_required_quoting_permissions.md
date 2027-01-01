---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb9bdb5f9769953f623ca5ff6eeebe3ecb493cbd5a7e816f29f9bfacb4e53efe
title: Verify and Update Required Permissions for Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_verify_required_quoting_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_verify_required_quoting_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3146f7e9a5e85cf066b6a62528def95a7dd1064965092aba7cd8dc9f1509f5
description: To view and create quotes, users must have access to certain information.
products:
  - Insurance
release: "264"
---
# Verify and Update Required Permissions for Quoting

To view and create quotes, users must have access to certain information.

Verify that permission sets provide users, including community users, access to these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315234e43">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315234e46">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315234e49">Permission Level Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d315234e43 ">Quote</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Group Census ID</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Source System</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Source System Identifier</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Total Fee for Term</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Total Tax for Term</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d315234e43 ">Quote Line Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Image ID</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e46 ">Source System Identifier</td>

            <td data-label="Permission Level Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315234e49 ">Read, Edit</td>

          </tr>
        </tbody>
      </table>

If your permission sets don't provide this level of access to users who view and create quotes, update them.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Open the permission set.
3. In the **Apps** section, click **Object Settings**.
4. Click the object.
5. Click **Edit**.
6. In **Field Permissions**, enable the appropriate permissions, for example, **Read Access** and **Edit Access**.
7. Repeat these steps for each of the custom fields.