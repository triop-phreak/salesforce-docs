---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ec02aea9b41d75a98402b58b1ff1d3384bf64f77bb70281506ca32191be683e
title: Business APIs to Integrate Media Cloud with WideOrbit WO Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_setup_ways_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup_ways_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f708ad8348925715787b8969b57ebc2c185f99d443052159d3049b860bb88b5
description: System integrators can use two standard business APIs to sync an account and its related data from Salesforce to WideOrbit WO Traffic and vice versa. They can integrate the APIs to sync data on-demand or at scheduled intervals.
products:
  - Media
release: "264"
---
# Business APIs to Integrate Media Cloud with WideOrbit WO Traffic

System integrators can use two standard business APIs to sync an account and its related data from Salesforce to WideOrbit WO Traffic and vice versa. They can integrate the APIs to sync data on-demand or at scheduled intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

## Sync Data from Salesforce to WO Traffic

Publishers can send their advertiser and agency accounts and their related data from Salesforce to WO Traffic by using the Account Sync Outbound business API. You can use the API to retrieve account data from Salesforce and then send the data to external systems where you manage advertiser and agency data such as WO Traffic.

The API takes an ad server account as the input and creates an asynchronous job that retrieves information about the ad server account. You can use the resource that the API's response provides to check the status of the job. After the job is complete, the Account External Identifier field of the ad server account is updated with the account ID that's created in the external system.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Global Media uses the Account Sync Outbond API to retrieve information about accounts at the end of the month and then sends the data to their WO Traffic instance.

## Sync Data from WO Traffic to Salesforce

Publishers can update advertiser and agency account information in Salesforce by using the Account Sync Inbound business API. You can execute the API after account information is retrieved from an external system such as WO Traffic.

The API takes the account and its related data as input and updates the corresponding account and contact records in Salesforce. The account that's being syned must be available in Salesforce, before the API is executed.

The API only updates the standard field of the account record and the remaing details from the input are added an an attachment of the account. The attachement can be used to execute other related business processes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important You can't execute the APIs from an Apex class or method.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Global Media uses the Account Sync Inbound API to retrieve information about accounts at the end of a sales cycle from their WO Traffic instance. The company then uses the data to update corresponding account and contact information in Salesforce.