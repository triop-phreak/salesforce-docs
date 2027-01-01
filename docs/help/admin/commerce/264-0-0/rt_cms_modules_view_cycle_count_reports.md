---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4b059df3fb1fd17ea1c39fb9a89b168466387ed59348c536409def92d8d167
title: View Cycle Count Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_view_cycle_count_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_view_cycle_count_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ddc8fd6d9bffccd66fb2a9c2c45cc1919f174752f3c228e6f95a16ff4dc79a8
description: See your history of cycle counts in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# View Cycle Count Reports

See your history of cycle counts in Point of Sale CMS.

1. Go to **Inventory > Cycle Count Report**.
2. Select your query parameters, located in the table below.
3. Select **Search**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219792e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219792e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">Store</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">Filter by Store ID. A required field</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">Cycle Count ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">Filter by the exact Cycle Count ID</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">From</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">All entries after this date</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">All entries before this date</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">Cycle Count Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">
              <p>Partial or Full</p>
              <p style="margin-bottom:0;">To filter for both partial and full, leave the Cycle Count Type field blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">External Batch Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">Filter by the exact external Batch ID</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e71 ">Product Variance Differential</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219792e74 ">
              <p style="margin-bottom:0;">Search for all entries where the total variance or product monetary value is greater than
                the value entered. For example, entering 2000 will show all entries where the difference in
                count quantity vs the expected count results in a product value variance of greater than
                2000.</p>
            </td>

          </tr>
        </tbody>
      </table>

Click **VIEW DETAILS** for an entry to get detailed information on the cycle count.