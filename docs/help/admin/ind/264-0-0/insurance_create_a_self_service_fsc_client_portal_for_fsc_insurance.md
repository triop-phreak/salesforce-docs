---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f1ba0e38fe7a9456220f8ac4fe77bad24dca8f8f90912366f523f6cf6181437
title: Create an Insurance Policyholder Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_self_service_fsc_client_portal_for_fsc_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_self_service_fsc_client_portal_for_fsc_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c35349dcc5c2372e21c3e5cb0ac8dcb674549719053c18613ea2c44e883f136
description: Work with a Financial Services Experience Builder template to create a self-service portal for your customers. Perform initial setup and branding, configure components, and then deploy a working portal to your sandbox.
products:
  - Insurance
release: "264"
---
# Create an Insurance Policyholder Portal

Work with a Financial Services Experience Builder template to create a self-service portal for your customers. Perform initial setup and branding, configure components, and then deploy a working portal to your sandbox.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
            <strong>USER PERMISSIONS NEEDED</strong>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">To create an Insurance Policyholder Portal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Create and Set Up Experiences AND View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">To customize an Insurance Policyholder Portal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Be a member of the portal AND Create and Set Up Experiences OR Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin, publisher, or builder in that portal</td>

        </tr>
      </tbody>
    </table>

From the Financial Services site template, configure pre-built components that allow policyholders to:

- View policy and claim summaries.
- Drill down to view details of policies and claim records.
- Upload relevant documents for claims.

Policyholders can launch any of these pages from the portal home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Insurance Policyholder Portal follows standard Experience Workspaces conventions:

- Use Experience Builder to configure, brand, and customize the Home page and pre-built components.
- Use Content Management and Moderation to set up the Knowledge Base.
- Use the [checklist](https://help.salesforce.com/s/articleView?id=ind.insurance_experience_cloud_site_setup_checklist__for_fsc_insurance.htm&release=264.0.0&type=5 "Use this checklist as a guide to perform Experience Cloud site setup tasks, to brand the home page and to update component properties.") as a guide to perform Experience Cloud site setup tasks, to brand the home page, and to update component properties.
- [Work with the home page](https://help.salesforce.com/s/articleview?id=ind.fsc_admin_portal_customize_home_page.htm&type=5) to personalize your Experience Cloud site.