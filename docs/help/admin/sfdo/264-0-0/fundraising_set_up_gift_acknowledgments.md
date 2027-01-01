---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38e0e0efdbf598ea56941d842a44e6b18e948108761965a8f0afaaaed9fb3046
title: Set Up Document Generation in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_set_up_gift_acknowledgments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_set_up_gift_acknowledgments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2279c684639fff88f2df889ea905b136de00a8cf90779ae2406fb92f8b7aa341
description: Enable server-side documentation generation to automatically generate gift acknowledgement and tax receipt documents.
products:
  - Nonprofit
release: "264"
---
# Set Up Document Generation in Nonprofit

Enable server-side documentation generation to automatically generate gift acknowledgement and tax receipt documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24950e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d24950e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d24950e36 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24950e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24950e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24950e81 ">To set up Document Generation:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d24950e84 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up Gift Acknowledgments, turn on person accounts. Give Salesforce admins the DocGen Designer permission set license and the SalesforceCRM Content User license. Give all users the DocGen User permission set. If you don't see these permission sets, make sure that you Salesforce account executive provisions the DocGen SKU for your org that's available at no additional cost.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

f you don’t see the DocGen permission set licenses in your Salesforce org, contact your Salesforce account executive.

1. From Setup, in the Quick Find box, enter Doc, and select **General Settings**.
2. Turn on **Design Document Templates in Salesforce**.
3. Go to **Document Generation Settings**.
4. Click **New**.
5. In the Label field, enter DocumentGenerationSetting.
6. In the Document Template Library Name field, enter DocGenDocumentTemplateLibrary.
7. Click **Enable Server-Side Documentation Generation**.
8. In Preview Type, select **PDF**.
9. Click **Create**.