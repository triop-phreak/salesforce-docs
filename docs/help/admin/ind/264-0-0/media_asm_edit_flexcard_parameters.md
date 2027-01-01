---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892fa008c58037723bf72af94289793ff487745c414083e13f0d184f5c6c5a03
title: Edit Flexcard Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_edit_flexcard_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44108dae825ecb0bc12f76c004695fce5af3074fb3393b1e999043402e1ba9e9
description: To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes.
products:
  - Media
release: "264"
---
# Edit Flexcard Parameters

To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32916e134">Media Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32916e137">Flexcard Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e134 ">Digital</td>

            <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e137 ">sfiAdsDigitalGrid</td>

          </tr>
          <tr class="">
            <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e134 ">Television</td>

            <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e137 ">
              <p>sfiAdsTVGrid</p>
              <p style="margin-bottom:0;">sfiAdsTvGridChild</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e134 ">Print</td>

            <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e137 ">sfiAdsPrintGrid</td>

          </tr>
          <tr class="">
            <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e134 ">Radio</td>

            <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32916e137 ">
              <p>sfiAdsRadioCalendarGrid</p>
              <p style="margin-bottom:0;">sfiAdsRadioParentGrid</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Before you edit a Flexcard, deactivate it.

1. Add the mediaType attribute either at the end or after the osname attribute, as the sequence changes after you migrate the FlexCards.
2. In the sfiAdsTvGridChild FlexCard, go to the sfiAdsdatagrid Lightning web component properties, and place the demoCodes attribute before the asmColumns attribute.
3. In the vplAdsTargetingChildClone FlexCard, go to the vplAdsFrequencyRange Lightning web component properties, and place the osname attribute at the end of the attribute lists.
4. In the vplAdsViewSummaryTab Flexcard, go to the sfiAdsLinearSummaryHandler Lightning web component properties, and place the spotColumns attribute before the programtotal attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note After you make the changes, click **Preview** to generate the Flexcard with the modified Lightning Web Component, and then activate the Flexcard.