---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2049c8ac617fbe3253a91c8cc083ef94bc9c50fdae91c37a201bb8cd34c52cf8
title: Complete the Address Update Request Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_complete_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_complete_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36e43eec6f9afd2f04aa1c6fef3b86963a0435b1cae6b716701a7a62b28148ae
description: Complete the Address Update request form.
products:
  - Financial Services
release: "264"
---
# Complete the Address Update Request Form

Complete the Address Update request form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d371693e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d371693e60 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d371693e60 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension OR FSC Service</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Retail Banking App, select **Accounts** from the dropdown menu.
2. On the Accounts tab, search for and select the Account name.
3. Click the **Address Update** quick action.
4. Complete the Address Change form with the client’s new address and click Next.
5. Select the records to update with the new address and click **Next**.
    
    The client can choose to update the address on Accounts and Financial Accounts records.
6. Select a Document Type and click **Upload Files** to select a copy of the supporting documentation with the new address. Then click **Next**.
    
    To validate the client’s identity, the client must provide a copy of the valid document type that contains the new address.
7. Review the address change details and click **Submit**.
    
    The address change request is successfully submitted. A case is created and assigned to a manager for approval.