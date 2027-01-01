---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1cc8d911f29795345fa78d51c0863f8b10ec3713b0b5396ad7346e894ab9b46
title: Update OmniStudio FlexCards for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d1a55683319d11c9d2314eeacb9ff89eb21385fb520e48c8ee9e5cd48e615cf
description: After you've migrated your Advertising Sales Management components, you must update the sequence of the OmniStudio FlexCard attributes for each media type, to parse the Configure Media Placements grid configuration.
products:
  - Media
release: "264"
---
# Update OmniStudio FlexCards for Advertising Sales Management

After you've migrated your Advertising Sales Management components, you must update the sequence of the OmniStudio FlexCard attributes for each media type, to parse the Configure Media Placements grid configuration.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In your Advertising Sales Management org, use the App Launcher to navigate to **OmniStudio FlexCards**.
2. For the targeting ChildClone FlexCard, click the Edit button, and place the **mediaType** attribute after the **osname** attribute.
    
    Repeat this step for each of the following FlexCards: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106152e76">Media Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106152e78">Omnistudio Flexcard Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e76 ">Digital</td>
                <td data-label="Omnistudio Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e78 ">sfiAdsDigitalGrid</td>
              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e76 ">TV</td>
                <td data-label="Omnistudio Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e78 ">sfiAdsTVGrid</td>
              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e76 ">Print</td>
                <td data-label="Omnistudio Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e78 ">sfiAdsPrintGrid</td>
              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e76 ">Radio</td>
                <td data-label="Omnistudio Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106152e78 "><a name="media_asm_update_flexcards__ul_j5g_wpm_fyb"><!-- --></a>
                  <ul id="media_asm_update_flexcards__ul_j5g_wpm_fyb">
                    <li>
                      <p>sfiAdsRadioCalendarGrid</p>
                    </li>
                    <li>
                      <p>sfiAdsRadioParentGrid</p>
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>