---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85bc826d71ee0173f14e5517e51a15911cefe98c86fe5e590a56d44e573a49af
title: Create a Partner Fund Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b4e4073d91144edb2c3023a6adcb2cc8a3da4deafa931173590c69c25805716
description: Partner users can request funds before marketing a vendor’s product or service. Channel account managers can approve the fund request. Fund requests are associated with channel partners, allocations, and campaigns to track how allocated funds are used.
products:
  - Experiences
release: "264"
---
# Create a Partner Fund Request

Partner users can request funds before marketing a vendor’s product or service. Channel account managers can approve the fund request. Fund requests are associated with channel partners, allocations, and campaigns to track how allocated funds are used.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63688e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">To create fund request</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">Create on fund request</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">To update fund request</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">Update on fund request</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">To delete fund request</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63688e70 ">Delete on fund request</td>

          </tr>
        </tbody>
      </table>

If you have a Partner License and have enabled Experience Cloud sites, the Market Development Fund objects are available in your org.

1. From the App Launcher, find and open **Fund Requests**.
2. Click **New** and enter the name, channel partner, requested amount, and status.
3. Save the fund request.

Requests can be updated. The budget associated with the updated request must have the same validation status as the original.

You can [create an approval workflow](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US) for partners to submit fund requests to the channel account manager. To prevent users from manually changing the status value on records they own, make sure the “Status” field on the Request object is set to Read-only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note We’ve created the **Total Approved Fund Requests** field for you. This formula field is automatically updated.