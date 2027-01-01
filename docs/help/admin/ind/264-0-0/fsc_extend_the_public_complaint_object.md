---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d11527cfb29f3702a76a35d7d03a56483fb996273a05fad248c54477e3e35cd
title: Configure the Public Complaint Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_extend_the_public_complaint_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_extend_the_public_complaint_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbfb2638faadeef3e4534475cfdc718d5acc301df70f6fba8f764ea0856bdea7
description: To store the financial account of a customer who is raising a complaint, add a field to the Public Complaint object.
products:
  - Financial Services
release: "264"
---
# Configure the Public Complaint Object

To store the financial account of a customer who is raising a complaint, add a field to the Public Complaint object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133454e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133454e57 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133454e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Public Complaint, and then select **Public Complaint**.
3. In Fields & Relationships, click **New**.
4. For the field type, select **Lookup Relationship** and click **Next**.
5. Select a related object.
    - If you want to use financial account information from the Financial Account Management Standard Objects data model, select the standard Financial Account object.
    - If you want to use financial account information from the Financial Services Cloud managed package, select the Financial Account object that’s associated with the managed package.
6. Enter a field label.
    - If you’re using the financial account information from the Financial Account Management Standard Objects data model, for Field Label, enter Related Financial Account.
    - If you’re using the financial account information from the Financial Services Cloud managed package, for Field Label, enter Financial Account.
7. Click **Next**.
8. Save your changes.