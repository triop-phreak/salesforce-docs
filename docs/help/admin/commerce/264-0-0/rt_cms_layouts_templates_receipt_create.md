---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a9173120e41643023f5fd74e91f081dab2e69ac8175b61f04a731d16689c08f
title: Set Up a Receipt Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_templates_receipt_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e1f493cf5dde1482aef2be2de373f08fb35728cff83dd629c2c5f001d904ace
description: Set up custom Point of Sale receipt layouts by configuring store-level print receipts and using templates for order returns. Learn to disable receipts and revert to layouts from Modern POS 7.16.5 and earlier, ensuring consistent and tailored customer experiences.
products:
  - Commerce
release: "264"
---
# Set Up a Receipt Layout

Set up custom Point of Sale receipt layouts by configuring store-level print receipts and using templates for order returns. Learn to disable receipts and revert to layouts from Modern POS 7.16.5 and earlier, ensuring consistent and tailored customer experiences.

- Modern POS App build: 8.0.1 & above
- Platform Support: iPhone & iPad
- Offline Support: Yes

The configuration settings mentioned in this article are managed at the merchant account level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note To use receipt layout generation found in Modern POS 7.16.5 and prior, don't configure a receipt template for the given receipt type. Modern POS will fall back on the prior implementation.

## Configure Store-Level Print Receipts

To configure store-level print receipts:

In CMS, go to **Store Management** | **Store Settings** | **Print Receipts**.

Configure the settings using the table below:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125128e98">Store Setting</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125128e101">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Store Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e98 ">Print Declined Credit Card Receipt</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e101 ">
                <p>Enable or disable if a receipt will be printed for declined credit card receipt.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If "App Config Settings"&gt;"Enable Declined Card Receipt Copy" must be
                      enabled if no Receipt Layout is configured.</div>
                  </div>
                </div>
              </td>

            </tr>
            <tr class="">
              <td data-label="Store Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e98 ">Languages Supported</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e101 ">All supported languages, please provide a default.</td>

            </tr>
            <tr class="">
              <td data-label="Store Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e98 ">Enable Declined Card Receipt</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e101 ">Enable or disable printing a receipt for a declined card.</td>

            </tr>
            <tr class="">
              <td data-label="Store Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e98 ">Printer Supported</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125128e101 ">Supported printer models with receipt paper width.</td>

            </tr>
          </tbody>
        </table>

Store settings for printer supported and languages must be set for the receipt layout to be rendered correctly. App config settings are the fallback configuration when there are no receipt layouts configured. For App Config Settings, go to **Modules** | **POS** | **Receipt** | **Receipt Configuration**. Receipt layouts are only configured at the merchant-level. They are not set for a given app config.

## Create a Receipt Layout

To create a receipt layout from scratch:

1. In CMS, go to **Layouts** | **Layout Templates** | **Print Receipts**.
2. Click **Create** in the top right of the screen.
3. Under Receipt Layout Name, assign a name to be remembered.
4. Under Receipt Type, select the receipt type.
5. Under Language, select the language to associate this template with.
6. Fill out and edit the appropriate sections.
7. Click **SAVE**.

## Disable a Receipt Layout

If you wish to disable a receipt layout and use the layout generation found in Modern POS 7.16.5 and prior, there are two ways to do so:

1. In the toolbar under Receipt type select **Remove option** and click **Save**.
2. Delete the receipt layout by clicking the trash icon next to the receipt layout.

## Configure Languages

Configuring different languages in receipt layouts is supported and they are configured at the layout level using the dropdown in the right toolbar as noted in [Creating a Receipt Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges."). However, the languages available in that pulldown must first be configured in the store settings as noted in [Creating a Receipt Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.").

1. In CMS, go to **Store Management** | **Store Settings** | **Print Receipts**.
2. Under Language supported, add the supported languages and set a default. By setting a default, if a layout doesn't exist for a configured layout then the default language layout will be used instead.
3. Set and save your changes.
4. Back in CMS, go to **Layouts** | **Layout Templates** | **Print Receipts**.
5. Create or edit an existing layout.
6. Under Language, select the language for the layout.
7. Save your changes.