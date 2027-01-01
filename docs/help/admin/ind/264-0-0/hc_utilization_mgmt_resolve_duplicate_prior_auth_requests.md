---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47f15b83137f864fb4e6fd4ec5fcd2a59da62277a469f448e2c5c0bf596be57e
title: Identify and Resolve Duplicate Prior Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_utilization_mgmt_resolve_duplicate_prior_auth_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_utilization_mgmt_resolve_duplicate_prior_auth_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c5b0e7ebaa43d5b091ac26929c4da06a71d770669b6c6bcd836fe90ffc855b8
description: Compare the details of potential duplicates of a prior authorization request using a table and mark records as duplicates to close the associated case.
products:
  - Health
release: "264"
---
# Identify and Resolve Duplicate Prior Authorization Requests

Compare the details of potential duplicates of a prior authorization request using a table and mark records as duplicates to close the associated case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191635e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191635e66 ">To access Data Model Object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191635e66 ">Data Cloud User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191635e66 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191635e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Utilization Management for Payers**.
2. Open a case record page and navigate to the Related tab.
3. Expand the Potential Duplicates section and compare the potential duplicate records identified for the case.
4. To display all the fields, including the fields with similar values across the records, click **Show All Fields** at the bottom of the comparison table.
5. To display only the fields with different values across the records, click **Show Only Differing Fields** at the bottom of the comparison table.
6. Select **Mark as Duplicate** for the case records that you've identified as a duplicate records.
7. Click **Done**.
    
    The status of the case records you marked as duplicate are updated to Closed.