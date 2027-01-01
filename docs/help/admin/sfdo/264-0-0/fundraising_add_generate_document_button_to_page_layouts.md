---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e08f1b0a05a4168f26250da9859e3b376d22e0c1acf5a262db161eb808460de
title: Add Generate Document Button to Page Layouts in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_generate_document_button_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_generate_document_button_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529e787716f460972a3a8d3e3ec44bbb66b7013d9a7384a5098a9c698d4870db
description: To access single acknowledgment generation, add the Generate Document button to the page layouts.
products:
  - Nonprofit
release: "264"
---
# Add Generate Document Button to Page Layouts in Nonprofit

To access single acknowledgment generation, add the Generate Document button to the page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8326e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8326e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8326e40 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8326e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8326e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8326e85 ">To add the Generate Document button to page layouts:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8326e88 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

The Generate Document Batch button is on the Fundraising Operations Home page by default.

To add the Generate Document button to the Account page of the Fundraising Strategy and Donor Engagement apps:

1. From Setup, go to Object Manager and open **Account**.
2. Click **Page Layouts** and then click **Account Layout**.
3. Drag the **Generate Document** button to the top of the Salesforce Mobile and Lightning Experience Actions pane.
4. Save your work.
5. Repeat these steps for Person Account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).