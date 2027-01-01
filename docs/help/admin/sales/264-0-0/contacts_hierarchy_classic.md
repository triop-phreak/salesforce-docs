---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf58e0308bafc2ac6346ec6560c1186ef13d2b5d9a991d2a36c24c74ec55c3f
title: Display Contacts in an Org Chart in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_hierarchy_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_hierarchy_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc3590c5cf6175fb71cc7e3cdf60446b72de312fca3238f494faab933b4f4473
description: Show the contacts on an account within an org chart in Salesforce Classic.
products:
  - Sales Cloud
release: "264"
---
# Display Contacts in an Org Chart in Salesforce Classic

Show the contacts on an account within an org chart in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68169e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">To view org chart:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">Read on contacts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">To change org chart:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">Edit on contacts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">To add, edit or delete hierarchy columns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68169e63 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Enter a contact in the Reports To field for every contact on an account except the one at the top of the org chart. If a contact’s Reports To field is empty, the org chart shows only a single person, regardless of how many contacts are assigned to the account.

1. On the contact’s details page, in the Reports To field, enter the name of the contact’s manager. Save your change.
2. To view the contact within an org chart, on the contact’s details page, click **View Org Chart**.