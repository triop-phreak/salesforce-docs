---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 212a8bebe3e89c0165591712be4e8b862c1ad0040fd264dd34fc748b7bf3d936
title: Relate Ad Servers to Advertisers, Agencies, and Contacts in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_relationship_create_ad_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_relationship_create_ad_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a0c4fa7e7ece87fa563c8f45945777d8675efa33b3fdcf83d204106d11cb6f3
description: Publishers often serve advertisements on their media properties for advertisers and agencies from specific external ad server instances. Individuals from the advertisers and agencies are also provided access to the ad server instance that serves their ads. The sales team can map the accounts of advertisers and agencies to the ad server instances that server their ads. The sales team can also map the contacts of the individuals from the advertisers and agencies to the ad server instance they have access to.
products:
  - Media
release: "264"
---
# Relate Ad Servers to Advertisers, Agencies, and Contacts in Advertising Sales Management

Publishers often serve advertisements on their media properties for advertisers and agencies from specific external ad server instances. Individuals from the advertisers and agencies are also provided access to the ad server instance that serves their ads. The sales team can map the accounts of advertisers and agencies to the ad server instances that server their ads. The sales team can also map the contacts of the individuals from the advertisers and agencies to the ad server instance they have access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15865e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15865e65 ">To associate ad servers with accounts and contacts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15865e65 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Map Advertisers and Agencies to their Ad Server Instances

1. From an Ad Server record, click **Related**.
2. On the Ad Server Accounts related list, click **New**.
3. Enter these values:
    
    - Ad Server Account Name: Enter an unique name that represents the account of the advertiser or agency.
    - Advertiser: Select the account that you want to associate with the ad server.
    - Ad Server Advertiser Identifier: Enter the unique identifier of the account on the external ad server instance.
    - Account Type: Select whether the selected account belongs to an advertiser or an agency.
    - Account External Identifier: Enter the unique identifier of the account on other external system.
    - Properties: Enter information about various attributes that are unique to the account in the external ad server instance such as labels.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)
    
    Tip If you can't find Advertiser or Agency as picklist values for the Account Type field, ask your Salesforce admin to add the picklist values in the Account Type field in the Ad Server Account object.
4. Save your changes.

## Map Contacts to their Company's Ad Server Instances

1. From the App Launcher, find and select **Ad Server Account Contact**.
2. Click **New** and enter these values:
    
    - Name: Enter the name that uniquely represents the individual and the ad server instance that they have access to.
    - Ad Server Account: Select the ad server account that belongs to the individual's company.
    - Contact: Select the contact of the individual who has access to the ad server instance.
    - Contact Type: Select the role of the contact.
    - Ad Server Account External Identifier: Enter the unique identifier of the individual on the external ad server in relation to the advertiser or agency they belong to.
    - Ad Server Account Properties: Enter information about various attributes that are unique to the individual in the external ad server instance such as the reports that the individual has access to.
    - Active: Select the checkbox to indicate that the individual currently has access to the external ad server instance.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)
    
    Tip If you can't find picklist values that represent the types of contacts you can try to relate to ad servers, ask your Salesforce admin to add the picklist values in the Contact Type field in the Ad Server Account Contact object.
3. Save your changes.