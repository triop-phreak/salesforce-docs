---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85d75627e5e619ea15b122646d75d72c1e1950a771a6653c34e737f6f30cd8a7
title: Assign Permissions for the Request Insurance Proof Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_assign_permissions_to_request_ins_proof.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_request_ins_proof.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d21924483ac2ef6c7ef79da362718faa56134f0ba297b59f6b92bc23a00dd6
description: To enable your users to access the Request Insurance Proof service process, assign the relevant permissions to them.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for the Request Insurance Proof Service Process

To enable your users to access the Request Insurance Proof service process, assign the relevant permissions to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173109e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173109e46 ">To assign permission sets to users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173109e46 ">
              <p dir="ltr">Industries
                Service Process, Industry Service Excellence, Omnistudio,</p>
              <p dir="ltr">Case, Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">FSC Insurance</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
              <p dir="ltr">OR</p>
              <p dir="ltr">Financial Services Cloud Basic</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Standard</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then click **Users**.
2. Select a user.
3. In Permission Set License Assignments, click **Edit Assignments**.
4. Select **Industry Service Excellence**, **Industries Service Process**, **Omnistudio User**, and **Financial Services Cloud Extension**, or **Financial Services Cloud Basic**, or **Financial Services Cloud Standard**.
5. Save your changes.