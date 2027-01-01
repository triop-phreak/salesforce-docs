---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c646a75a5a0aa9d24561982d9cc6c02e7edef3661bc2726aeb34c2f2dcaa1db
title: Differences Between Omnistudio and Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_differences_between_omnistudio_and_omnistudio_for_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d77d2a8198845ecf5ca0cc0075676ab22b00bfef62176ebca64d1ae1408bff2f
description: For the managed package runtime, Omnistudio and Omnistudio for Managed Packages differ in a few ways, but the key differences are the data models, the features available in each, and how you access each suite depending on your org licenses. Think of Omnistudio and Omnistudio for Managed Packages as two versions of an application suite, not two types of packages. While Omnistudio uses the standard object model, Omnistudio for Managed Packages uses the custom object model. That difference is why the two versions don’t have exactly the same features.
products:
  - Omnistudio
release: "264"
---
# Differences Between Omnistudio and Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, Omnistudio and Omnistudio for Managed Packages differ in a few ways, but the key differences are the data models, the features available in each, and how you access each suite depending on your org licenses. Think of Omnistudio and Omnistudio for Managed Packages as two versions of an application suite, not two types of packages. While Omnistudio uses the standard object model, Omnistudio for Managed Packages uses the custom object model. That difference is why the two versions don’t have exactly the same features.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Omnistudio for Managed Packages (Custom Objects)

Omnistudio for Managed Packages is the original version of a set of services, components, and data model objects used to create Industry Cloud apps by setting up guided interactions using data from your Salesforce org and external sources. Some of the features in Omnistudio for Managed Packages include the original Angular Vlocity Cards and Omniscripts (Angular was supported until December 31, 2022), LWC Omniscripts and LWC Flexcards, Vlocity Interaction Launcher, Omnistudio Data Mappers, Integration Procedures, and Calculation Procedures and Matrices.

Omnistudio for Managed Packages features are available as part of an Industries managed package (Health and Insurance, and Communications, Media, and Energy) and are built with custom objects.

## Omnistudio (Standard Objects)

Beginning Summer '21, some of the Omnistudio for Managed Packages features were built using the standard data model. Instead of using custom objects, the features use standard objects. Features in the Omnistudio application suite are Flexcards, Omniscripts, Data Mappers, Integration Procedures, Business Rules Engine (which replaced Calculation Procedures and Matrices in Winter '22), and, with the right license, Document Generation. Not all Omnistudio for Managed Packages features are available in Omnistudio. See [Supported Features in Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&type=5&language=en_US).

Omnistudio includes these standard Omnistudio features. However, if you have an Industries managed package but want to take advantage of features only available with the Omnistudio, you must get the Omnistudio license. If you installed Omnistudio and Salesforce Industries packages in that order, Omnistudio features are accessible, with a few exceptions. See [OmniStudio-First Side-by-Side Package Installation Results](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_first_side_by_side_package_installation_results.htm&type=5&language=en_US).

## Comparison of Omnistudio with Omnistudio for Managed Packages

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192417e86"> </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192417e89">
              <p style="margin-bottom:0;">Omnistudio (uses standard objects)</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192417e95">
              <p style="margin-bottom:0;">Omnistudio for Managed Packages (uses custom objects)</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Packages</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">To view, create, and modify content using the Omnistudio designers in
                standard runtime, your org must have the Omnistudio package or an
                Industry managed package with an Omnistudio license installed. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Omnistudio Content and
                  Runtime</a>.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">To view, create, and modify Omnistudio for Managed Packages content, you
                must have an Industries managed package installed. Omnistudio for Managed
                Packages products ship with Industries managed packages.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Available products and supported features</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Features in Omnistudio and
                  Omnistudio for Managed Packages</a>.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Features in Omnistudio and
                  Omnistudio for Managed Packages</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Objects</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">Omnistudio products use standard objects, which are included with
                Salesforce by default. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_object_types.htm&amp;type=5&amp;language=en_US" target="_blank">What’s the Difference Between Standard
                  and Custom Objects?</a>.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">Omnistudio for Managed Packages uses custom objects, which extend
                standard functionality and store information that’s unique to an org. See
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_object_types.htm&amp;type=5&amp;language=en_US" target="_blank">What’s the Difference Between Standard
                  and Custom Objects?</a>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Object Names and Descriptions</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_sobject_descriptions.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio sObject Descriptions</a>.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Omnistudio Configuration Settings</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">Enable or disable Omnistudio feature settings in Setup &gt; Omni
                Interaction Config.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">Enable or disable Omnistudio for Managed Packages feature settings in
                Setup &gt; Custom Settings.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Omnistudio Metadata API Support</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p>Enable Omnistudio Metadata API support to retrieve and deploy Omnistudio
                content with Salesforce DX CLI and the&nbsp;Ant&nbsp;Migration Tool. Spaces and
                special characters aren't supported.</p>
              <p>Before you deploy data packs in Omnistudio orgs where Omnistudio metadata
                is enabled, make sure that the object names, Types, and SubTypes are
                alphanumeric.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Omnistudio Metadata API
                  Support</a>. </p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">Not applicable.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Adding Custom Content</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">Not applicable</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p>When the Managed Package runtime is enabled:</p><a name="os_differences_between_omnistudio_and_omnistudio_for_vlocity__ul_oyy_vyz_scc"><!-- --></a>
              <ul id="os_differences_between_omnistudio_and_omnistudio_for_vlocity__ul_oyy_vyz_scc">
                <li>For Flexcards, activate the Flexcard to generate a custom Lightning
                  Web Component and then add the generated FlexCard component in the
                  Lightning App and Experience Builders.</li>
                <li>For Omniscripts, activate the Omniscript to generate a custom
                  Lightning Web Component and then add the generated Omniscript
                  component or use the Vlocity LWC Omniscript Wrapper component in the
                  Lightning App and Experience Builders.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Adding and Viewing Standard Content</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p style="margin-bottom:0;">In the standard runtime, use the standard Omniscript and Flexcard
                components available in the Lightning App and Experience Builders. See
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Omnistudio Content and
                  Runtime</a>.
              </p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">Not applicable. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e86 ">
              <p style="margin-bottom:0;">Modifying Standard Content</p>
            </td>

            <td data-label="Omnistudio (uses standard objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e89 ">
              <p>Beginning in Winter '23, to modify a standard component that ships with
                your Industries license, create a version of the component. </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Omnistudio Content and Runtime</a>.</p>
            </td>

            <td data-label="Omnistudio for Managed Packages (uses custom objects)" class="slds-cell-wrap" style="vertical-align:top;" headers="d192417e95 ">
              <p style="margin-bottom:0;">You can clone and modify custom components that ship with your Industries
                license.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Does Your Org Use Custom or Standard Objects? (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to determine whether your org uses Omnistudio standard objects or Omnistudio for Managed Packages custom objects, go to Setup and find **Omni Interaction Configuration**.
- **[Supported Features in Omnistudio and Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page lists the differences in the available components and supported features in Omnistudio and Omnistudio for Managed Packages. Omnistudio for Managed Packages components are built using custom objects in the Omnistudio managed package runtime. Omnistudio, which uses Salesforce standard objects and the Omnistudio standard runtime, doesn’t support all the features available in Omnistudio for Managed Packages components.
- **[Which Version of Omnistudio Do You Have? (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_which_version_of_omnistudio_do_you_have.htm&release=264.0.0&type=5)**  
    For the managed package runtime, determine which version of the Omnistudio application suite you’re using. The name of the managed package you installed may not correspond to Omnistudio or Omnistudio for Managed Packages.