---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73195507fdb066e538d020294de5710d111e05df9d5176449482084d41089165
title: Set Up Catalogs and Pricing Elements for OOH and In-Store Media Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_catalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_catalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910f8c6d88fca25ef0e09877854eab85d152a6e4d13928ca75ade924a9077dfb
description: Set up the catalogs, and pricing elements that OOH and in-store products rely on.
products:
  - Media
release: "264"
---
# Set Up Catalogs and Pricing Elements for OOH and In-Store Media Planning

Set up the catalogs, and pricing elements that OOH and in-store products rely on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, and Unlimited Editions with Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11166e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11166e53 ">To set up catalogs and pricing elements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11166e53 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. Create a catalog for each media type, for example:
    
    - Outdoor for OOH
    
    - In-Store for in-store
2. Create a category for each media type, for example:
    
    - Billboard for OOH
    
    - Cloud Kicks for in-store
3. Create the rate types for the media types:
    
    - PerScreenPerWeek for OOH
    
    - PerStorePerWeek for in-store
        
        Make sure that you capture the unit of measure for each rate type.
4. Create product classifications for OOH:
    
    - Name: OOH Classification
    - Rate type: PerScreenPerWeek
        
        Set the PerScreenPerWeek as the default rate type.
    
    - Name: In-Store Classification
    - Rate type: PerStorePerWeek
        
        Set the PerStorePerWeek as the default rate type.
5. Add these picklist values to the pricing model picklist on the Ad Quote Line Item object:
    
    - PerScreenPerWeek for OOH
    
    - PerStorePerWeek for in-store