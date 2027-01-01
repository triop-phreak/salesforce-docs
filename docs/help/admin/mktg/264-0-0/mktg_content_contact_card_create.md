---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67771d9b759dbf224bdfd8cc28b12d0619c39de8a6b75aaa5eaf9bc42ad2db39
title: Create and Manage a Contact Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_contact_card_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_contact_card_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa412870739c00187410d770dcadf252204bcf3db3c384cc6351334ddb39000
description: A Contact Card (VCF) is a digital business card that allows customers to save your brand’s verified identity including your logo, phone number, website, and address to their mobile devices.
products:
  - Marketing
release: "264"
---
# Create and Manage a Contact Card

A Contact Card (VCF) is a digital business card that allows customers to save your brand’s verified identity including your logo, phone number, website, and address to their mobile devices.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42139e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42139e49 ">To create a contact card</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42139e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Contact Card

Create virtual contact cards and send as MMS messages so that subscribers can save your contact info directly to their mobile devices.

1. From your marketing workspace, click Add, and then select **Content**.
2. Select **Contact Card (VCF)** as the content type and then click **Create**.
3. Enter a title for the contact card. The API name is auto-populated based on the title.
4. To autopopulate the contact details, upload the VCF file. The maximum file size is 300 KB.
5. To add the contact details manually, complete these details.
    1. Enter the contact display name and phone number.
    2. Click **Select Image** to upload a contact photo. For optimal display, use a 250×250 pixel image in JPEG, GIF, or PNG format. The maximum file size is 300 KB.
    3. To provide additional company details, enter the subheader.
    4. Enter your company website and email address.
6. Save your changes and click **Publish**.

After you publish the contact card, you can upload it as media in MMS messages.

## Unpublish a Contact Card

Unpublish the contact card to prevent users from saving outdated or incorrect information.

1. From your marketing workspace, open a contact card, and then click **Unpublish**.
2. Review the warnings, and determine if any other changes are required, and then click **Next**.
3. Decide when to publish the contact card.
    - To unpublish the contact card immediately, click **Unpublish Now**.
    - To unpublish the contact card later, click **Schedule Unpublish**, and enter a date and time. Then, click **Schedule**.