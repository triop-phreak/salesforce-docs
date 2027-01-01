---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aec757bd337e076acf9975d42a81276d572f3adde4126053dcb0eae45b66248
title: Update Person Account Page Layout in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_update_person_account_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_update_person_account_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd8e6b91a7c289fc2615126ec6d01012703607317847b866e1a9ca1cac26c2d
description: Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.
products:
  - Education Cloud
release: "264"
---
# Update Person Account Page Layout in Education

Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33430e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33430e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33430e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33430e88">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33430e91">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33430e88 ">To update the person account page layout:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d33430e91 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

## Fields from the Contact Point Address Object

Manage multiple addresses by using fields from the Contact Point Address object on the Person Account page layout.

To use the seasonal, Is Primary, Is Undeliverable, standardization, and change address fields, add them to the Contact Point Address page layout. Then, in the Lightning App Builder, apply Contact Point Address as a related list to the Person Account page layout.

## See the Donor Giving Summary on the Person Account Page

Make it easy to track donations by adding the Donor Giving Summary on the individual person account page.

1. In the Philanthropy and Partnerships app, go to a person account page.
2. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/setup_gear_icon.png) and select **Edit Page**.
3. Click **Save**.
4. Click **Activate**.
5. On the Org Default tab, click **Assign as Org Default**.
6. Select either **Desktop** or **Desktop and phone**.
7. Click **Next**.
8. Save your work.