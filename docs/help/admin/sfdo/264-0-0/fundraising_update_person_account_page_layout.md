---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 923303c9477a09e39284dad52948bd8bbed7980eebc441b8c847ab7a793fbfb8
title: Update Person Account Page Layout in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_update_person_account_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_update_person_account_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8d7917293468c7af6e8a153dbd35f34730dd16fb9e8a9eea8d4922020fb0af3
description: Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.
products:
  - Nonprofit
release: "264"
---
# Update Person Account Page Layout in Nonprofit

Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23152e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d23152e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d23152e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23152e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23152e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23152e85 ">To update the person account page layout:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d23152e88 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

## Fields from the Contact Point Address Object

Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.

To use the seasonal, Is Primary, Is Undeliverable, standardization, and change address fields, add them to the Contact Point Address page layout. Then, in the Lightning App Builder, apply Contact Point Address as a related list to the Person Account page layout.

## See the Donor Giving Summary on the Person Account Page

Make it easy to track donations by adding the Donor Giving Summary on the individual person account page.

1. In the Philanthropy and Partnerships app, go to a person account page.
2. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/setup_gear_icon.png) and select **Edit Page**.
3. Click **Save**.
4. Click **Activate**.
5. On the Org Default tab, click **Assign as Org Default**.
6. Select either **Desktop** or **Desktop and phone**.
7. Click **Next**.
8. Save your work.