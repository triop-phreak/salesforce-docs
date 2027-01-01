---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6efdcf51c73dae348595fd29e63d0abaacc653ae168278f1aa81b2c7e9dd9d7f
title: Use Flow Metadata to Enable Translated Product Catalogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_enable_translated_catalogs_flow_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_enable_translated_catalogs_flow_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e86d281c3c5dec641a45f7278f3b854849fa51716ed1119060c8245c7df675e
description: One method for enabling translated product catalogs is to download an updated version of the Discover Products flow and use its metadata to create a new flow.
products:
  - Revenue Cloud
release: "264"
---
# Use Flow Metadata to Enable Translated Product Catalogs

One method for enabling translated product catalogs is to download an updated version of the Discover Products flow and use its metadata to create a new flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise, Unlimited, and Developer Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39681e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39681e64 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39681e64 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39681e64 ">To enable translations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39681e64 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

To use the metadata from the updated Discover Products flow, you'll create and download a new flow from your org to your local machine. Then you'll replace the contents of the new flow with the contents of the updated Discover Products flow and upload the new flow to your org.

1. Download [Discover\_Products\_With\_Translations.flow](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Discover_Products_With_Translations.flow).
2. In Your Salesforce org, select **Setup** then search for and select **Flows.**
3. Open the flow Discover Products.
    
    ![Selecting the flow called Discover Products from the list of available flows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_translate_select_flow.png)
4. In Flow Builder, select **Save As New Flow** and name your new flow Discover Products With Translations.
    
    Make a note of the API name that's generated automatically. For example, Discover\_Products\_With\_Translations.
5. Open Workbench from [https://workbench.developerforce.com](https://workbench.developerforce.com) and connect it to your org. Salesforce doesn’t maintain Workbench, so we can’t address issues or bugs related to using it. We recommend that you use our alternative and integrated tools. See [Replacement Tools for Workbench](https://help.salesforce.com/s/articleView?id=platform.replacement_workbench_tools.htm&language=en_US) for more information.
6. On the **Metadata** tab, choose the option for **Metadata groups**
7. For Input, enter **Flow**
8. For Members, enter the API name of the new flow, Discover\_Products\_With\_Translations.
9. Check **Single Package**
10. Select **Retrieve**.
    
    ![Using Workbench to retrieve a flow that will be downloaded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_translate_retrieve_metadata.png)
11. When the retrieval succeeds, select **Fetch** then **Download**.
12. In the default download location on your local machine, find and extract the file retrieve.zip.
13. Delete the file Discover\_Products\_With\_Translations.flow that you extracted from the ZIP file. On Windows, it's retrieve\\flows\\Discover\_Products\_With\_Translations.flow. On MacOS and Linux systems it's retrieve/flows/Discover\_Products\_With\_Translations.flow
14. Move or copy the version of Discover\_Products\_With\_Translations.flow you downloaded in the first step to the folder retrieve\\flows (for Windows) or retrieve/flows (for MacOS and Linux).
15. Open Discover\_Products\_With\_Translations.flow in a text editor an verify that the flow name defined in the `<interviewLabel>` and `<label>` XML tags matches the name of your flow. Also, note of the API version that's defined in the `<apiVersion>` tag and be sure that Workbench is set to the same version.
    
    ![Verifing the <interviewLabel> and <label> XML tags match the name of the flow and the API version matches what's set in Workbench](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_translate_verify_metadata.png)
16. Save the file and close the editor.
17. Create a zip file called package.zipthat includes the flows directory (which in turn contains Discover\_Products\_With\_Translations.flow) and the file package.xml. Be sure to keep the same relative locations of the flow and XML files in the zip file. The flow should be in the flows folder and the XML file should be at the top level of the archive.
18. To upload the new flow to your org, go back to Workbench and select the **Deploy** tab.
19. For File, choose the package.zip file.
20. Check **Single Pagkage**.
21. Select **Deploy**.
    
    ![Deploying the updated flow to enable translated product catalogs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_translate_deploy.png)
22. When package.zip finishes uploading, activate the new flow by going to **Setup** > **Flows**.
23. Locate and select the flow Discover Products With Translations.
24. In the flow, select **Activate**.

To check your work, go to any quote or order and select **Browse Catalogs** to see the translated product catalog names.