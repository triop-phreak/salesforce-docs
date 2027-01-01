---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c246767e73a9607556a6a212a791b4ec96ec95d983afdcf30e1c02d3533b0cfd
title: Customize the Radio Spot Calendar Style and Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_customize_radio_spot_calendar_style_and_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_radio_spot_calendar_style_and_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 820cea53ade81d403d66b15e6b5b626b976a3e08b4c5de4b9df8daf17462c09c
description: With Winter '25, you can customize the style and display of the spot calendar on the Radio planning grid. The styling of the cells depends on the adOmniCss.css component in the static resource files.
products:
  - Media
release: "264"
---
# Customize the Radio Spot Calendar Style and Display

With Winter '25, you can customize the style and display of the spot calendar on the Radio planning grid. The styling of the cells depends on the adOmniCss.css component in the static resource files.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

- **[Create the MediaAdSalesCustomRadioHandler Apex Class](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_mediaadsalescustomradiohandler.htm&release=264.0.0&type=5)**  
    The MediaAdSalesCustomRadioHandler Apex class fetches the units for a particular quote line item, and assigns custom properties, such as info, stausCode, and customClass, to the line item, according to the convertSplitsToRecords method in the Apex class.
- **[Create the BulkCheckAvailability Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_bulkcheckavailability.htm&release=264.0.0&type=5)**  
    The BulkCheckAvailability Integration Procedure invokes the MediaAdSalesCustomRadioHandler Apex class, and returns the response from the Apex class.
- **[Create the sfiAdsCustomRadioPaginationHandler Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_sfiadscustomradiopaginationhandler.htm&release=264.0.0&type=5)**  
    The sfiAdsCustomRadioPaginationHandler Lightning Web Component is an extension to the existing sfiAdsRadioPaginationHandler Lightning Web Component. Add your CSS-related updates to sfiAdsCustomRadioPaginationHandler.
- **[Update the sfiAdsRadioParentGrid Flexcard](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_sfiadsradioparentgrid.htm&release=264.0.0&type=5)**  
    The sfiAdsRadioParentGrid Flexcard references the sfiAdsRadioPaginationHandler Lightning Web Component, by default. Replace sfiAdsRadioPaginationHandler with sfiAdsCustomRadioPaginationHandler.
- **[Edit the Style of the Radio Spot Calendar](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_style_radio_spot_calendar.htm&release=264.0.0&type=5)**  
    The adOmniCss.css component is an unmanaged text file that you can edit, to customize the style of the radio spot calendar.