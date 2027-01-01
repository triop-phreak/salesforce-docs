---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1399179db1e2cdfc45e9409c5029d5c825d3be80b6e9d4b2a2192aee7b00963
title: Define Metadata Values from the Flexcard Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_define_metadata_values_from_the_flexcard_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_define_metadata_values_from_the_flexcard_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ea78c50c6f021f9c4b8b8b875a904c7a2d075f0718b995cde96717264c9b434
description: For the managed package runtime, define the metadata values for the generated Flexcard LWC from the Flexcard Designer. When your Flexcard is active, use the Publish Options feature to configure API Version, Targets, Description, and other metadata values from a GUI or code editor.
products:
  - Omnistudio
release: "264"
---
# Define Metadata Values from the Flexcard Designer (Managed Package)

For the managed package runtime, define the metadata values for the generated Flexcard LWC from the Flexcard Designer. When your Flexcard is active, use the **Publish Options** feature to configure API Version, Targets, Description, and other metadata values from a GUI or code editor.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Configuration File Tags](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags).

Before You Begin

- You must activate your Flexcard to view the Publish Options feature. See [Activate a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, activate a Flexcard to generate an LWC and publish it to a Lightning page or Experience Builder site. After you activate a Flexcard, you can’t edit it or add elements to it.").

1. From the Flexcards tab, click a version of a Flexcard to open the Flexcard Designer.
2. From the Flexcard Designer submenu, click the down arrow next to **Activate**, and click **Publish Options**.
3. Enter or update values for these properties:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167777e104">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167777e110">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">Master Label</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p style="margin-bottom:0;">Update the visible name of generated LWC as you want it to appear
                    in the Lightning App Builder and Experience Builder. The default is
                    the Name you used to create the Flexcard and, which is visible in
                    the Setup panel.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p style="margin-bottom:0;">Enter a description for your generated LWC.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">API Version</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p style="margin-bottom:0;">Defines the API version of your generated LWC. The default is the
                    API version used when creating the Flexcard. When creating a new
                    Flexcard, the default value is the current API version.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">Runtime Namespace</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p style="margin-bottom:0;">(Read-Only) Defines the Vlocity package namespace.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">Is Exposed</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p style="margin-bottom:0;">When enabled, your card component is public. By default, this
                    feature is enabled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e104 ">
                  <p style="margin-bottom:0;">Targets</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167777e110 ">
                  <p>Select where your generated LWC is accessible. By default,
                    <strong class="uicontrol">Home Page</strong>, <strong class="uicontrol">Record
                      Page</strong>, and <strong class="uicontrol">App Page</strong> are
                    selected to enable use on a custom home page, a record page, and an
                    app home page.
                  </p>
                  <p style="margin-bottom:0;">To enable the use of your LWC on an Experience Builder site, select
                    <strong class="uicontrol">Community Page</strong>. To enable the use of your
                    generated LWC on an Experience Builder site with configurable
                    properties, select <strong class="uicontrol">Community Default</strong>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
4. (Optional) Beginning Winter '22, define an attribute that creates a public property from the **Exposed Attributes** feature in the Setup panel. See [Create a Public Property for a Flexcard LWC in the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer.htm&release=264.0.0&type=5 "For the managed package runtime, in the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lighting App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable ({Session.AttName}) where merge fields are supported, such as in a Text element and a data source parameter.").
5. To manually update metadata, click **Editor** to view the XML. See [XML Configuration File Elements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_configuration_tags).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Do not manually modify a public property created as an **Exposed Attribute** (Step 4).
    
    ```
    <targetConfig targets="lightning__AppPage"> 
        //default property  
        <property name="debug" type="Boolean" /> 
        //default property         
        <property name="recordId" type="String" />       
    </targetConfig>
    <targetConfig targets="lightning__RecordPage">
        //default property
        <property name="debug" type="Boolean"/>
        //do not modify property created as an Exposed Attributes                      
        <property name="recLimit" type="Boolean" label="Record Limit" />               
    </targetConfig>
    ```

What’s next: Add a custom component SVG icon to your generated Flexcard LWC. See [Add a Custom Component SVG Icon to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_custom_component_svg_icon_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add an SVG resource as the custom icon for your generated LWC to easily identify it in the Lightning App Builder and the Experience Builder. Use the Publish Options feature on an activated Flexcard to update the default icon with a custom SVG resource.").