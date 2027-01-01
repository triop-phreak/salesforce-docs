---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c287ae0a4dfb15bfdfc40108a505b3f68b67d3dde72ecfdcd4541ba8175cd614
title: Customize Page Layouts for Partner Fund Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_request_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_request_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c52190424977989230db8dc7db3aefc43a60d815d2b9c7b761ec42977061e9
description: Page layouts control field visibility and behavior for different types of users. Partner users submit fund requests and channel account managers approve them.
products:
  - Experiences
release: "264"
---
# Customize Page Layouts for Partner Fund Requests

Page layouts control field visibility and behavior for different types of users. Partner users submit fund requests and channel account managers approve them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101972e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101972e70 ">To create or customize page layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101972e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create two partner fund request page layouts: one for the channel account manager (CAM) and one for the partner user.

1. From Setup, enter Request in the Quick Find box, then select **Page Layouts** under Partner Fund Request.
2. Create a Partner Fund Request [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for channel account managers by cloning the primary partner fund request layout. Let’s call this **Marketing Fund Request- CAM**.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for. Typically, channel managers approve and update requests.
4. Save the page layout.
5. Create another page layout for the partner users, keeping in mind that they submit fund requests.