---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c51babf4373a375c987344e056325a2bcd116e76b4bc39b34b8f41aed057e05c
title: Enable Guided Product Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_enable_guided_product_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_enable_guided_product_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8bde1fa4dd02e93391ac728af28dfa81bfe5a35fa8714e60afd8b057bf6ebc5
description: Before you configure Guided Product Selection to help users find the right products, you must enable Product Discovery, Discovery Framework, Omnistudio, and Guided Product Selection. Then, deploy a predefined template to create an Omniscript that’s used to configure questionnaires.
products:
  - Revenue Cloud
release: "264"
---
# Enable Guided Product Selection

Before you configure Guided Product Selection to help users find the right products, you must enable Product Discovery, Discovery Framework, Omnistudio, and Guided Product Selection. Then, deploy a predefined template to create an Omniscript that’s used to configure questionnaires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149849e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149849e62 ">To set up Guided Product Selection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149849e62 ">
              <p>Product Catalog Management Designer permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Complete the Prerequisites for Guided Product Selection Setup

- Make sure that you have access to Omnistudio.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Omnistudio isn’t available with Product Catalog Management by default. Omnistudio is available as a part of other products such as Revenue Cloud or as a standalone Omnistudio license.
    
    The Omniscript for Guided Product Selection can be accessed by using the Omnistudio managed package designer or the Omnistudio standard designer.
    
    - To use the Omnistudio managed package designer, enable the Managed Package Runtime setting, and then enable the Managed Package Designer setting. If needed, enable the Deploy Custom Lightning Web Components setting. See [Omnistudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&language=en_US).
    - To use the Omnistudio standard designer, disable the Managed Package Runtime setting, and then disable the Managed Package Designer setting. See [Omnistudio Standard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_designers_common.htm&language=en_US).
- Enable Discovery Framework and then turn on the Import or Export setting. See [Enable Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_discovery_framework.htm&type=5&language=en_US) and [Configure Import or Export Settings](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_import_or_export_settings_beta.htm&type=5&language=en_US).
- Turn on the Use Indexed Data for Product Listing and Search setting. See [Product Index and Search in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_and_search_of_product_catalog.htm&release=264.0.0&type=5 "Enable sales reps to find products quickly and easily with an index of all the products available across catalogs. Specify searchable fields and attributes that users can use to search the index for products.").
- Enable the necessary Product Discovery settings. See [Configure Product Discovery Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&release=264.0.0&type=5 "Select the context definition, qualification procedure, and pricing procedure to populate the information that users see when they use Product Discovery. After you enable qualification and pricing procedures for Product Discovery, you can enable or disable them for the Product List, Product Details, or Product Bundle Details components.").

## Enable Guided Product Selection

1. From Setup, find and select **Product Discovery Settings**.
2. Enable **Guided Product Selection**.

## Deploy the ProductGuidedSelectionIntegration Omniscript

The ProductGuidedSelectionIntegration Omniscript generates a Pub/Sub event—containing the discovery framework response ID—which initiates a search on the Product List component. In Discovery Framework, the Omniscript also saves user responses, which are used by the Guided Product Selection API to search for products. When designing Omniscripts for assessments, include the ProductGuidedSelectionIntegration Omniscript as the final step to configure these essential settings automatically.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework, select **General Settings**.
2. Enable **Sample Templates**.
3. In the Sample Templates section, click the **Discovery Framework Sample Template** page link. The Discovery Framework Sample Templates page appears.
4. Deploy the **Guided Product Selection** template.
5. Access Omnistudio: From the App Launcher, find and select the **Omnistudio** app. The Omniscripts tab appears.
6. Expand **ProductGuidedSelection/Integration**.
7. Click **ProductGuidedSelectionIntegration**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important Don’t change the ProductGuidedSelectionIntegration omniscript. On the Setup tab, the message framework must be Pub/Sub. On the Properties tab, the remote class must be Store Responses and the remote method must be invokeMethod.
8. Click **Activate Version**.

To users (sales reps and customers) who use Guided Product Selection, assign the necessary permission sets and provide record access. See [Permissions to Access Product Discovery](https://help.salesforce.com/s/articleView?id=ind.product_catalog_permissions_to_access_product_discovery.htm&release=264.0.0&type=5 "To provide users access to Product Discovery data and components, assign the necessary permissions and data access.").