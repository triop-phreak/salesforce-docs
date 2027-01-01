---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f99d8e59ea7c05e5693a8cdcfc7d6e179f9a55cb0373189dc2309520b920a7a5
title: August Build Summary (11.3.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_11_3_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cca4110f932b46bd6201d8bd2a617a7b18a7b92ea47026457724a6e5106b2ed
description: Build summary for Modern POS version 11.3.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# August Build Summary (11.3.1)

Build summary for Modern POS version 11.3.1, including what new features and changes it contains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106602e36">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106602e39">Feature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e36 ">Core Platform</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Get Your In-Store Operations Up and Running Quickly
                  </a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Simplify Merchant Region Setup and Management
                  </a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e36 ">Inventory Management</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Edit Cycle Count Batches to Avoid Recounts and Missed Sales Opportunities
                  </a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Ensure Complete Data Capture with Bulk Inventory Exports
                  </a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Maintain Store Compliance by Blocking Sales and Returns of Restricted Products
                  </a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Process Returns Efficiently with Fulfillment Information</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e36 ">Receipt</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106602e39 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_3_1.htm&amp;release=264.0.0&amp;type=5">Ensure Legal Compliance with Conditional Content on Printed Receipts</a></td>

          </tr>
        </tbody>
      </table>

## Core Platform

## Get Your In-Store Operations Up and Running Quickly

What it does: Activate your POS app and set up new store registers in CMS with automated, remote registration. Previously, you had to enter the installation ID, store ID, and other mandatory fields to install and activate a register. For remote registration, CMS automatically generates a unique installation ID and displays a QR code you can scan or download to start the registration process. This streamlined registration reduces manual steps, minimizes input errors, and speeds up device setup while keeping store and register details accurate.

How to configure in CMS:

- Go to **Store Management|****Registers** and select a store ID from the drop down.
- Click **Create**.
- To enable remote registration and auto-populate the Installation ID (2), turn on **Remote Installation Registration**(1).
- To activate the register for in-store associates, turn on **Automatically Set Register to Active on Remote Activation**.
- Enter a register ID and click **Save**.

![The Register creation settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_register_auto_install.png)

See Also: [Point of Sale Registers](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_point_of_sale_registers.htm&release=264.0.0&type=5 "Configuring Point of Sale (POS) registers lets you track devices that run the Retail Cloud store app."),[Activate and Register Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5 "Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method.")

## Simplify Merchant Region Setup and Management

What it does: Manage merchant–locale–regions (MLRs) from the Merchant Regions tab in CMS. Previously, creating or updating MLRs required manual setup or external processes. Now, you can add MLRs and configure the region, currency, language, and multilanguage settings. Save time, maintain accurate configurations, and manage your merchant region data more easily in one location.

How to configure in CMS: Go to **Advanced** | **Merchant Config** and switch to the Merchant Region Config (1) tab. Add new MLRs (2) by setting the region, currency, default language, and supported languages.

![The Merchant Config settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_merchant_region.png)

See Also: [Merchant Configuration and API Integration Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_merch_config.htm&release=264.0.0&type=5 "Merchants in the CMS have key properties such as their name, locale, region, and currency support. Using Cloud configuration details, Point of Sale connects to the merchant's e-commerce platform. View the merchant's developer credentials, API keys, and related API usage details for efficient API management. You can also determine if the environment is active and if it's a store merchant.")

## Inventory Management

## Edit Cycle Count Batches to Avoid Recounts and Missed Sales Opportunities

What it does: Store associates can now edit cycle count batches to perform adjustments without reconciling a full cycle count. With this change, associates can fix scanning mistakes or bulk entry errors for individual items quickly and easily. Store managers and store associates (with manager permissions) can delete serialized products and edit the number of nonserialized products. Additionally, batches now show the total products and total quantity counted during an in-progress batch. These values update dynamically as products are scanned into the batch. On the cycle count report page, these values are shown only for closed batches.

How to configure in CMS:

- Go to **Store Management|****Associates Management|****Approval Policies Configuration**.
- Create an Approval Policy for the **Cycle Count Batches Actions Policy Feature** for store associates.
- Select **STORE\_Manager** as the Approving Role for the policy.

![The Cycle Count Screen in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_edit_cycle_counts.png)

Learn more:

- [Store Associate Approval Policies](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&release=264.0.0&type=5 "Control which features and roles in Point of Sale CMS require approval.")
- [Manage Cycle Count as a Manager](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_managing_cycle_count.htm&release=264.0.0&type=5 "If you are a store manager, you can use manager-specific views in Point of Sale CMS to oversee store associate counts, manage and edit batches, and view product statuses to efficiently monitor and maintain accurate inventory.")
- [Perform Cycle Count as an Associate](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_perform_cycle_count_as_associate.htm&release=264.0.0&type=5 "As an associate, you can create and use batches to perform cycle counts for store inventory in Point of Sale CMS.")

## Ensure Complete Data Capture with Bulk Inventory Exports

What it does: Simplify your nightly inventory data management by consolidating all event data into a single file. Schedule nightly processing and designate a single destination directory for the consolidated file to make sure that all events are captured and exported.

How to configure in CMS: Go to **Feeds** | **Export Jobs**and create a Bulk Inventory Export Event.

![The Export Screen configured with bulk inventory in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_ensure_complete_data.png)

Learn more: [Exporting Inventory Events in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP).")

## Maintain Store Compliance by Blocking Sales and Returns of Restricted Products

What it does: Create restriction rules to block the sale and return of specific products. If a restricted product is added to the cart, the product is flagged and can’t be sold or returned. You can apply the restrictions to all stores or selected stores. You can also restrict products in Buy Online, Fulfill In-Store (BOFIS) and Buy Online, Pickup In-Store (BOPIS) orders. The restriction rules help you maintain compliance with regulations like product recalls, protect brand standards, and prevent prohibited or outdated items from being shipped.

How to configure in CMS: Go to **Store Management** | **Restriction Configuration**and create a rule. Set the restriction type, restricted product rules, and restricted store rules.

![The Restriction Configuration Screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_maintain_store_compliance.png)

Learn more: [Create Product Restrictions with Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_restrictions.htm&release=264.0.0&type=5 "Configure rules that block specific products from being sold, returned, or included in inventory processing at selected store locations.")

## Process Returns Efficiently with Fulfillment Information

What it does: If a shopper returns an item in store, associates can now view fulfillment information on the return screen. The information on the return screen now matches the information on the customer’s order history page. Associates can validate fulfillment types on the return screen in both online and offline modes.

How to configure in CMS: Go to **Store Settings** | **Store Fulfillment** | **Omni Settings**and turn on Enable Omni Fulfillment Options V2 and Group Same Fulfillment Type Items.

![The Returns Screen in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_process_returns_efficiently.png)

Learn more: [Manage Returns & Exchanges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns.htm&release=264.0.0&type=5 "Point of Sale provides flexible return options, including Buy Online Return In Store (BORIS), appeasements, and No Receipt Returns (NRR), to meet customer needs. Point of Sale also validates refunds to prevent fraud. Shoppers can return and exchange products at the point of sale (POS).")

## Receipt

## Ensure Legal Compliance with Conditional Content on Printed Receipts

Automatically print legally required content on sales receipts for qualifying transactions with conditional receipt sections. For example, add a conditional image receipt section to print legal receipt stamps in Japan. Implement custom rules to print conditional text and images on customers’ receipts so your business stays compliant with local tax regulations. Additionally, you can set conditional display rules for the following PS tags:

- :ps\_net\_0\_subtotal
- :ps\_payment\_tender\_type
- :ps\_payment\_card\_type (new)
- :ps\_payment\_funding\_source (new)

How to configure in CMS:

- Go to **Layouts|****Layout Templates|****Print Receipts**.
- On your Order receipt layout, add a receipt section for Text or Image.
- Turn on **Display Based on Conditions** before adding conditional rules.

![The Layouts Template Screen configured with conditions in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_ensure_legal_compliance.png)

Learn more:

- [Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.")
- [Configure Receipts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_config.htm&release=264.0.0&type=5 "Customize Point of Sale receipt appearance to match your branding and create a consistent customer experience. Control email receipt-sharing options so that you can ensure secure and efficient delivery. Format receipt content to highlight important information and improve readability.")