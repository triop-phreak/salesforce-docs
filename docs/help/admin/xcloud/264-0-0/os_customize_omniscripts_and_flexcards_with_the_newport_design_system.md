---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fd4b976ec245ae7de8d360b47c91af52ada3029bdd628b59323d64e55dff963
title: Customize Omniscripts and Flexcards with the Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_customize_omniscripts_and_flexcards_with_the_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_customize_omniscripts_and_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac893a16397e97838399a0fd24abc8eac64b8ce45d61291b9c6cf1896839355
description: For the managed package runtime, to customize the appearance of your Omniscripts or Flexcards, edit the CSS and HTML files in the UI subdirectory of the directory where you cloned Newport.
products:
  - Omnistudio
release: "264"
---
# Customize Omniscripts and Flexcards with the Newport Design System (Managed Package)

For the managed package runtime, to customize the appearance of your Omniscripts or Flexcards, edit the CSS and HTML files in the `UI` subdirectory of the directory where you cloned Newport.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Beginning with Vlocity Insurance and Health Spring '20 , download the HTML, CSS, and ReadMe files for every available Lightning web component in one file.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314322e53">
              <p style="margin-bottom:0;">Release</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314322e59">
              <p style="margin-bottom:0;">HTML, CSS, and ReadMe Download File</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d314322e53 ">
              <p style="margin-bottom:0;">Vlocity Insurance and Health Spring '20 </p>
            </td>

            <td data-label="HTML, CSS, and ReadMe Download File" class="slds-cell-wrap" style="vertical-align:top;" headers="d314322e59 ">
              <p style="margin-bottom:0;">
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uk5/pNCl8lE_lxOZfTHjuY4BfIiPpP0MFqgn3sIKiSoUD84" target="_blank">Download</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Themes are stored in the `design-tokens` folder. To create a new theme for your Omniscripts or Cards, copy the vlocity-newport-skin folder to a new folder and edit the files in it as required. To change the color scheme of a theme, edit the skin's `*color.yml` files. Some colors are specified using hex RGB codes, others are specified using tokens that resolve to hex RGB colors. These tokens are defined in the `aliases/color.yml` file. To change colors for a specific component, examine its definition to find the source of its color properties, and trace it to the definition.

When you change colors, the Newport components are recompiled, so there is a slight delay before your changes are reflected in the Previewer.

**Simple Example**: Using the Previewer, look at the definition for the `input` element, noting the orange underline. To change the color of the line, edit `design-tokens/vlocity-newport-skin/background-color.yml` and change the setting for `COLOR_BORDER_INPUT_ACTIVE` to a different color token defined in `/aliases/color.yml` . To verify your change, view the input component using the Previewer.

For an optimal appearance on all viewing platforms, set control width to 6. Smaller widths might not render well on every platform.

## Previewing Your Changes

To view the effect of Newport styles on an Omniscript, edit its Script Configuration and paste the path to the top-level CSS file (by default, xxx.css) into the CUSTOM HTML TEMPLATES field.

The Newport Previewer enables you to view the definition, appearance, and behavior of Newport components and utilities. You can see how the component will render on desktops, tablets, and smartphones.

To preview an element or utility, choose it from the lists in the left pane. To view the code behind it, click `</>`.

The restriction tree displays the hierarchy of element definitions, from the base implementation through all the derived ones. To view a specific definition, click the corresponding node in the restriction tree.