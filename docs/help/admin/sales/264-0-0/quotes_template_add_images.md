---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f81479e2474c03352bf3f5cc81cfdccc09f8cad72d6208fe329527c93138f79
title: Add an Image to a Quote Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_template_add_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_template_add_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22f54d5e7268f12a9f7d6f93274b4bebf8c6622a5d6157dd64ff47d1a6ead15b
description: Show an image, such as your company logo, in your quote template’s body, header, or footer.
products:
  - Sales Cloud
release: "264"
---
# Add an Image to a Quote Template

Show an image, such as your company logo, in your quote template’s body, header, or footer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26970e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26970e73 ">To create quote templates: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26970e73 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26970e73 ">To view quote templates:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26970e73 ">View Setup and Configuration</td>
          </tr>
        </tbody>
      </table>

Before you begin, review key [considerations](https://help.salesforce.com/s/articleView?id=sales.quotes_template_considerations_for_adding_images.htm&release=264.0.0&type=5 "Before you add images to quote templates, consider a few key points.").

## Insert an Uploaded Image

1. To use an image that’s stored in Salesforce CRM Content, locate the image, and then download it to your local file directory.
2. Drag Text/Image Field into place in the header, the footer, or any section in the body.
3. Click the image icon, click **Choose File**, and then select the image in your file directory.
4. Click **Open** and then **Insert**.
    
    The image appears in the field. To resize it, drag the sizing handles, which show the image’s height and width in pixels.
5. Click **OK**.
6. To see how the image looks in PDFs that are created from the template, click **Save and Preview**.
7. To suppress the title from appearing on the template or PDF, select Hide Title in Section Properties.

## Insert an Image from a Salesforce Web Address

1. If you need to, upload the image to the Documents tab, or define a static resource.
2. Drag Text/Image Field into place in the header, the footer, or any section in the body.
3. To suppress the title from appearing on the template or PDF, select **Hide Title**.
4. Click **OK**.
5. On the Documents tab or the Static Resources page, open the image’s detail page, click **View File**, and then copy its URL.
6. In the quote template editor, click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/resources-global/_corporate/images/wrench.png) in the title bar of Text/Image Field.
7. Click the image icon, and then click the Web Address tab.
8. Paste the URL into the URL field, and then click **Insert**.
9. Click **OK**.
10. To see how the image looks in PDFs that are created from the template, click **Save and Preview**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important If the image is removed from the Documents tab or Static Resources page where it’s stored, the template displays a message that the image isn’t available. Restore the image, open the template, delete the error message image, and then paste the URL again.