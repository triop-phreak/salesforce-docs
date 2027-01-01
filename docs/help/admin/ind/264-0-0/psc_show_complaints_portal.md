---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da8796b974f5f8456f8f687f17d247c09fb812f8f1166dbe241ae78611b0478
title: Show Complaints on the License and Permit Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_show_complaints_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_show_complaints_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 716e880dc2b8f1b9800e5aafed0ebefd49660a35481daa2c7e9e82e46d0506da
description: Show constituents a list of complaints that they've filed.
products:
  - Public Sector
release: "264"
---
# Show Complaints on the License and Permit Site

Show constituents a list of complaints that they've filed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36821e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36821e63 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36821e63 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

The My Complaints Experience Cloud site page uses a list view from the Public Complaint object to show constituents the complaints that they've filed. Before you configure the site page, create a My Complaints list view in Public Sector.

1. In Experience Builder for your licenses and permits site, go to the **My Complaints** page.
2. Drag the **Record List** component to the content area of the page.
3. Specify the record list properties.
    1. For Object Name, select **Public Complaint**.
    2. For Layout, select **Full**.
    3. For Filter Name, select **My Complaints**.
4. Preview your changes and publish them to the site when you're ready.