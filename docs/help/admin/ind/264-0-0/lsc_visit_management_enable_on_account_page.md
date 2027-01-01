---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54b753422aa268a92ae919de2fdb9937bb6d3c3fe8de352b191e6576ba8ab154
title: Enable New Visits on an Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_enable_on_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_on_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 194886a691516ea3cf3534917fb54f53d913d91210bc54a5bd0d5951c16ff12f
description: Add the New Visit action to the Account page layout so that users can create visits directly from a Healthcare Professional (HCP) or Healthcare Organization (HCO) profile page.
products:
  - Life Sciences
release: "264"
---
# Enable New Visits on an Account Page

Add the New Visit action to the Account page layout so that users can create visits directly from a Healthcare Professional (HCP) or Healthcare Organization (HCO) profile page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33537e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33537e40 ">To modify actions and layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33537e40 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object manager**.
2. For HCPs, select **Person Account**.
3. Select **Page Layouts** and edit the layout assigned to your field users.
4. In the palette, select Mobile & Lightning Actions.
5. Drag the New Visit action into the Salesforce Mobile and Lightning Experience Actions section.
6. Click **Save**.

For HCOs, repeat these steps by using the Account object from Object Manager.