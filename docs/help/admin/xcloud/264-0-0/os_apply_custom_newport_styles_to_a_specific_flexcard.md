---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64c703c76046e7c3d9dcafe7f6d91f25d5b3390b20f5cc24263c2873384de3b2
title: Apply Custom Newport Styles to a Specific Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_apply_custom_newport_styles_to_a_specific_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_apply_custom_newport_styles_to_a_specific_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9617d11f3b8aa6bb509ab843ccbc83dd8e18322b42fc62816d5048f01bea0ff8
description: For the managed package runtime, overwrite global Newport styles for a specific Flexcard. For example, if your Flexcard requires unique branding across multiple components, you can create custom Newport styles and load them in your Flexcard as a static resource.
products:
  - Omnistudio
release: "264"
---
# Apply Custom Newport Styles to a Specific Flexcard (Managed Package)

For the managed package runtime, overwrite global Newport styles for a specific Flexcard. For example, if your Flexcard requires unique branding across multiple components, you can create custom Newport styles and load them in your Flexcard as a static resource.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Loading custom Newport styles directly on the Flexcard overwrites custom global Newport styles. See [Brand Flexcards Globally with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_brand_flexcards_globally_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, customize the appearance of Flexcards throughout your org with the Newport Design System. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own customizations. Newport includes Storybook.js, a browser-based preview tool that enables you to see your changes in action.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

For minor style modifications on elements, see the Style panel in the Flexcard designer when an element is selected on the canvas. See [Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5 "For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122691e72">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122691e72 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before You Begin

Create a Flexcard with a Newport **Theme**. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").

1. Get the Newport styles and modify them by following one of the following tasks:
    
    - Get the Newport styles from the Newport Design System git repo, and modify as needed. See [Apply Global Branding to Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_apply_global_branding_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, use the Newport Design System (NDS) to apply global style changes to Flexcards. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own customizations.").
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        To avoid potential styling issues, confirm that the version available in the repo is the same version available in your org. Perform the following tasks:
        
        1. From Setup, enter Static Resources in the Quick Find box, then select **Static Resources**.
        2. Click newport.
        3. Click **View file** to download the zip file.
        4. Decompress the file and open the `package.json` file and note the `version` number.
        5. Compare the version number with the latest version available in the git repo.
    - To overwrite newportZipUrl global custom styles available as a static resource, modify the styles in your local Newport project where the original custom styles were created. See [Deploy Global Style Changes to Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_global_style_changes_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, add any changes to the Newport Design System theme by uploading the theme in a Salesforce org. Install your theme so that all Flexcard designer users can use it to preview their Flexcards. Apply modifications to the Newport templates by adding a Static Resource that overrides the Newport preview wherever it is available."). Otherwise, download the static resource as follows:
        
        1. From Setup, enter Static Resources in the Quick Find box, then select **Static Resources**.
        2. Click newportZipUrl.
        3. Click **View file** to download the file.
        4. Decompress the zip file and open the folder in your chosen code editor, such as in Visual Studio.
        5. Modify the CSS as needed.
2. Upload the custom styles as a zipped file into your org as a static resource. See [Creating a Static Resource](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_resources_create.htm).
3. In the Flexcard Designer, click the Setup tab, and click **Styling Options**.
4. In the **Custom Newport StyleSheet File Name** field, enter the file name for that Static Resource that stores your custom Lightning styles.