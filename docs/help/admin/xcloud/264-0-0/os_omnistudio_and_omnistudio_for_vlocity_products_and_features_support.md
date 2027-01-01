---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e49c608014c77447975d00978b83acb66799cfd8befe586f0db1938ac97a6e30
title: Supported Features in Omnistudio and Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b151ff841a4a7b7aba701f489cc8f558c7d25e799d4a81d8a27d89b151ddfb1c
description: For the managed package runtime, this page lists the differences in the available components and supported features in Omnistudio and Omnistudio for Managed Packages. Omnistudio for Managed Packages components are built using custom objects in the Omnistudio managed package runtime. Omnistudio, which uses Salesforce standard objects and the Omnistudio standard runtime, doesn’t support all the features available in Omnistudio for Managed Packages components.
products:
  - Omnistudio
release: "264"
---
# Supported Features in Omnistudio and Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, this page lists the differences in the available components and supported features in Omnistudio and Omnistudio for Managed Packages. Omnistudio for Managed Packages components are built using custom objects in the Omnistudio managed package runtime. Omnistudio, which uses Salesforce standard objects and the Omnistudio standard runtime, doesn’t support all the features available in Omnistudio for Managed Packages components.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Omnistudio doesn’t currently support these features from Omnistudio for Managed Packages and the managed package runtime:

- Omnistudio Tracking Service

Before migrating from Omnistudio for Managed Packages to Omnistudio, check your use of and dependency on these features.

## Omniscripts

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:24.038461538461537%">
          <col style="width:25.961538461538463%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e68">Feature or Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e71">Available in Omnistudio?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e74">Available in Omnistudio for Managed Packages?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e77">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Omniscripts</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">LWC-based Omniscripts</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Angular-based Omniscripts</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">No</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">
              <p style="margin-bottom:0;">In Omnistudio for Managed Packages, Omniscripts built on&nbsp;AngularJS
                are no longer supported. We recommend migrating them to the Omniscript
                Lightning web component (LWC) framework for continued support. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_convert_an_angular_omniscript_to_an_lwc_omniscript.htm&amp;language=en_US" target="_blank">Convert an Angular Omniscript to an LWC
                  Omniscript</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Custom global styles</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Omni Interaction Config</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Custom Settings</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">
              <p style="margin-bottom:0;">Omniscripts in LWR Experience sites</p>
            </td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_your_omniscript_to_an_experience_page_19992.htm&amp;type=5&amp;language=en_US" target="_blank">Add Your Omniscript to an Experience Cloud
                Page</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Extend the Lightning web components for Omniscript elements</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Google API Key</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>

          <tr class="">
            <td data-label="Feature or Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Embed a standard Omniscript on a Lightning or Experience
              page</td>

            <td data-label="Available in Omnistudio?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes </td>

            <td data-label="Available in Omnistudio for Managed Packages?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Embed a custom Omniscript on a Lightning or Experience
              page</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">
              <p>Custom-generated Omniscript components run from an installed Omnistudio
                or industry managed package.</p>
              <p style="margin-bottom:0;">Omniscript components run in the Omnistudio standard runtime.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>

          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Embed an Omniscript within an LWC</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Send on behalf of others (SOBO) with DocuSign</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">Cloning file-based Omniscripts</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">New versions of file-based Omniscripts</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">No</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e68 ">For single language Omniscripts, custom labels available for system
              messages</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e71 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e74 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e77 ">
              <p>In the managed package runtime, custom labels are provided for system
                labels which you can add translations for the required
                languages.</p>
              <p>In the standard runtime, single language Omniscripts use
                autotranslated system labels that appear based on the user's
                locale.</p>
              <p style="margin-bottom:0;">After migrating to the Omnistudio standard runtime,
                Omniscripts use the autotranslated system labels. Custom label
                translations set up in the managed package runtime don't work in the
                standard runtime after migration.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Flexcards

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e344">Feature or Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e347">Available in Omnistudio?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e350">Available in Omnistudio for Managed Packages?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e353">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Flexcards</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">LWC-based Flexcards</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Angular-based Flexcards</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">No</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">In Omnistudio for Managed Packages, Flexcards built on AngularJS are no
              longer supported. We recommend migrating your Angular-based Flexcards to
              LWC-based Flexcards for continued support.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Custom global styles</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Omni Interaction Config</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Custom Settings</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Flexcards in Lightning Web Runtime (LWR) Experience sites</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Vlocity Actions</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Exposed Attributes</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">When a Flexcard component is selected in the Lightning and Experience
              Builders, exposed attributes must be manually entered as JSON key-value
              pairs in the Exposed Variables field.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Embed a standard Flexcard on a Lightning or Experience
              page</td>

            <td data-label="Available in Omnistudio?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes </td>

            <td data-label="Available in Omnistudio for Managed Packages?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Embed a custom Flexcard on a Lightning or Experience
              page</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 "> Flexcard publish options with <a href="https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html" target="_blank">XML configuration</a>&nbsp;</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">Cloning file-based Flexcards</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e344 ">New versions of file-based Flexcards</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e347 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e350 ">No</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e353 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Omnistudio Data Mappers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e567">Feature or Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e570">Available in Omnistudio?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e573">Available in Omnistudio for Managed Packages?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e576">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Security settings</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Omni Interaction Config</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Custom Settings</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Cache</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Scale Cache</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Platform Cache</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">You can’t clear the Scale Cache. However, you can turn it off for
              Omnistudio by adding an Omni Interaction Config record with <code>Name=TurnOffScaleCache</code> and <code>Value=true</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Input Type for Data Mapper Loads: sObject</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Data Mapper Loads: Interface objects</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Data Mapper Loads: Pre-processor classes</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">Is Process Super Bulk</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">n/a</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 "> Process Super Bulk is a Data Mapper property available if the Input Type is
              sObject. It helps process large jobs spread over multiple Salesforce Apex batch jobs
              without exceeding Salesforce governor limits. Performance enhancements make this
              feature unnecessary in Omnistudio on the standard runtime. Use small batch sizes to
              process large workloads.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e567 ">sObject Input Type as picklist option</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e570 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e573 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e576 ">This feature isn’t supported in the Omnistudio standard
              designer.</td>

          </tr>
        </tbody>
      </table>

## Integration Procedures

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e725">Feature or Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e728">Available in Omnistudio?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e731">Available in Omnistudio for Managed Packages?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e734">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">Security settings</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Omni Interaction Config</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Set in Custom Settings</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">Vlocity Scheduled Jobs &amp; Batch Jobs</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">In the Omnistudio standard runtime, Integration Procedure Batch Actions,
              which call Vlocity Scheduled Jobs, aren’t supported.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">Cache</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Scale Cache</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Platform Cache</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">You can’t clear the Scale Cache. However, you can turn it off for
              Omnistudio by adding an Omni Interaction Config record with <code>Name=TurnOffScaleCache</code> and <code>Value=true</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">List Actions</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">Error logging</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 "> </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">VlocityErrorLog__c</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">Errors in Integration Procedures are still logged to the
              VlocityTrackingEntry__c object with <code>Name=Error</code> if configured that way. The Test Procedure feature
              still writes data to those objects when you run them as Test
              Procedures.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">Intelligence Actions</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Deprecated</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">Supported in older versions but deprecated in the managed package
              runtime.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e725 ">OmniForm Actions</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e728 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e731 ">Deprecated</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e734 ">Supported in older versions but deprecated in the managed package
              runtime.</td>

          </tr>
        </tbody>
      </table>

## Calculation Procedures and Matrices

Omnistudio Integration Procedures have actions that call Expression Sets and Decision Matrices. Expression Sets and Decision Matrices are similar to Calculation Procedures and Matrices in Omnistudio for Managed Packages.

## Omni Analytics, Tracking Service, OmniOut, and Apex

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e915">Feature or Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e918">Available in Omnistudio?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e921">Available in Omnistudio for Managed Packages?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353704e924">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Tracking Service</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">
              <p>No</p>
              <p style="margin-bottom:0;">This feature isn't implemented in Omnistudio standard runtime and
                isn't available after you migrate from the managed package
                runtime.</p>
            </td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">OmniOut</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">To use OmniOut in Omnistudio standard runtime and designer, install a managed
              package in your org.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Omni Analytics</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">Yes</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">
              <p>For differences, see <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_omnianalytics_standard.htm&amp;release=248&amp;language=en_US" target="_blank">release notes</a>.</p>
              <p style="margin-bottom:0;">In Omnistudio,
                Omni Analytics works with Google Analytics 4. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Tracking triggers</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">in Omni Interaction Configuration</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">in Custom Settings</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Trigger names</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">contain underscores</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">contain periods</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Apex: VlocityOpenInterface</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">For the Omnistudio standard runtime, use <code>System.Callable</code> instead. See <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_interface_System_Callable.htm" target="_blank">Callable Interface</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e915 ">Apex: Custom Functions registered through metadata</td>

            <td data-label="Available in Omnistudio?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e918 ">No</td>

            <td data-label="Available in Omnistudio for Managed Packages?" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e921 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d353704e924 ">
              <p>In the custom object model, functions are defined using this syntax:
                <code>FUNCTION(“ClassName”, “MethodName”, )</code>
              </p>
              <p dir="ltr">In the
                standard object model, functions are defined using this
                syntax:<code>FUNCTION(“CustomStringFunctions”, “”, )</code></p>
              <p style="margin-bottom:0;">See
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_update_omnistudio_custom_functions_after_migration.htm&amp;type=5&amp;language=en_US" target="_blank">Update Omnistudio Custom Functions</a>
                and <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_function_reference_56716.htm&amp;language=en_US" target="_blank">Function Reference</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_update_omnistudio_custom_functions_after_migration.htm&amp;type=5&amp;language=en_US" target="_blank">Update Omnistudio Custom
                  Functions</a>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>