---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba5e85bd51fd2dd293c6496f1d351e675bc026f7cb31efdebcb7830142df460b
title: Create the BulkCheckAvailability Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_bulkcheckavailability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_bulkcheckavailability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2a4e882d43fddf957d31b55155d6ae493ec89df62e6d4d94e1515e4216afa0b
description: The BulkCheckAvailability Integration Procedure invokes the MediaAdSalesCustomRadioHandler Apex class, and returns the response from the Apex class.
products:
  - Media
release: "264"
---
# Create the BulkCheckAvailability Integration Procedure

The BulkCheckAvailability Integration Procedure invokes the MediaAdSalesCustomRadioHandler Apex class, and returns the response from the Apex class.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51753e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51753e53 ">To create, read, update, or delete Omnistudio components:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51753e53 ">OmniStudio Admin</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio Integration Procedures**.
2. Create an Integration Procedure with these details:
    
    - Integration Procedure Name: BulkCheckAvailability
    - Type: sfiAds
    - SubType: BulkCheckAvailability
3. Save your changes.
4. Add a remote action with these details:
5. Add a response action after the remote action, with these details:
    
    - Element Name: Response
    - response (under Additional Output): %ApexCallout:response%
6. Activate the newly created version of the Integration Procedure.