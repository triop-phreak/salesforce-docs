---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2563baa752ea8244fc2885fb90695043656971f5643a87807835d0bf0e630922
title: Customise Invoice PDF Template with Your Company Logo
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_document_generation_logo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_document_generation_logo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 341a24a7395e5e1f98e17e01d0ed51aabc3f427f9047ba39ad1453d206e439eb
description: Add your company logo to invoice PDF documents by uploading the logo file to your Salesforce org. Generated invoice PDFs show the logo at the top of the document.
products:
  - Revenue Cloud
release: "264"
---
# Customise Invoice PDF Template with Your Company Logo

Add your company logo to invoice PDF documents by uploading the logo file to your Salesforce org. Generated invoice PDFs show the logo at the top of the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192446e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192446e75 ">To add your company logo to invoice PDF documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192446e75 ">DocGen Designer permission set</td>

          </tr>
        </tbody>
      </table>

If you haven't installed Document Generation 2.0 in your Salesforce org, [install Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&language=en_US) to use the logo capabilities.

Document Generation 2.0 supports dynamic image tags, which are used to add the company logo on PDF documents.

1. From the App launcher, find and select **Files**.
2. Upload the logo.
    
    Make sure your logo file is in PNG format and follows this file naming convention: Company\_Logo.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Only one logo can be uploaded as a File records. To change the logo, delete the existing logo and add a new logo.

When you generate invoice PDF documents, you see the logo at the top of the PDF document.

#### See Also

- [Dynamic Images in Server-Side Document Generation 2.0](https://help.salesforce.com/s/articleView?id=ind.doc_gen_serverside_dynamic_images_one.htm&language=en_US)