---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3125847444595664cf166ab4ff2d50bcb6de7d918bf5596e377b73cceb45376
title: Add Einstein Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_einstein_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_einstein_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71f95615cf91b3e1ce344976c2846d2557ad4c1b9ba5b9cf2b034d7abaee361
description: Add the Einstein Summary component to the Public Complaint record page by using the Lightning App Builder. The Einstein Summary component helps generate summaries using a prompt template based on design-time attributes.
products:
  - Financial Services
release: "264"
---
# Add Einstein Summary

Add the Einstein Summary component to the Public Complaint record page by using the Lightning App Builder. The Einstein Summary component helps generate summaries using a prompt template based on design-time attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience.</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Financial Services
                Cloud and FSC Service Einstein Add-On are enabled.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d358507e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358507e66 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358507e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to the Lightning App Builder.
2. Edit the Lightning page that you use for records.
    
    If you don’t have this page in Lightning App Builder, you can create one. See [Create an App Home Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&type=5&language=en_US) and [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).
3. Drag the Einstein Summary component onto the page layout. 
    
    In the Lightning App Builder, you can add, edit, or remove components to change the page layout. Reorder components by dragging them around the canvas. Customize the component properties as required. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US).
4. Save your changes, and then activate the page.

#### See Also

- [Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)