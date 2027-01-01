---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90e00194f0b38cbd569e105625ad9d40bf66f07e51fef177e247576c2dd2b42
title: Change Ownership of Bulk Extraction Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_ownership.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_ownership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b65f259cce3b74bb20d5efd78029b09e0ff43c36e4a2541444c5a9e385bc8b4f
description: As a Salesforce admin managing extractions for a team, assign extraction results to the appropriate users for review and contract creation by changing ownership.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Change Ownership of Bulk Extraction Results

As a Salesforce admin managing extractions for a team, assign extraction results to the appropriate users for review and contract creation by changing ownership.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52130e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52130e72 ">To change ownership of extraction results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52130e72 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Contract Extraction Results**.
2. Select one or more records.
3. Click **Change Owner**.
4. Select a new owner.
5. Save your changes.
6. Assign the new owner Contracts AI User, CLM Runtime User, and Data Cloud User permission sets.
7. Assign the owner at least one contract record type through either their profile or the Record Type Access settings in their permission set.