---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20846d30839ec5f79f8d732c1f1fd8d53907be4dbb0d994d609bb46c1671ca96
title: Share a Financial Deal from the Financial Deal Participants Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_share_financial_deal_from_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_share_financial_deal_from_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d0a3be6e19c26db260a3defc20854cd7342054f2bddafc71947affe57dcb8a
description: Give users access to a record without writing complex code. You can share a financial deal record with a user or a group by adding them as participants to the record from the Financial Deal Participants related list. With this approach, you can share a record with only one user or a group at a time.
products:
  - Financial Services
release: "264"
---
# Share a Financial Deal from the Financial Deal Participants Related List

Give users access to a record without writing complex code. You can share a financial deal record with a user or a group by adding them as participants to the record from the Financial Deal Participants related list. With this approach, you can share a record with only one user or a group at a time.

### Required Editions

To share a financial deal and to access the Financial Deal Participant object, ensure that compliant data sharing is enabled for the Financial Deal object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76934e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76934e75 ">To share a financial deal from the Financial Deal Participants related
              list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76934e75 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From a financial deal record page, on the Financial Deal Participants related list, click **New**.
2. From the Participant list, search for and select the user or the group that you want to share the financial deal with.
3. Select a participant role, enter comments, and select **Active**.
4. Save your changes.