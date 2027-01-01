---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6318b239884f1d53ff6bea1ab1b860a47a886e7b0e25966a2893b705be2c077
title: Engagement Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_engagement_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_engagement_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 951c0599eb8d10ab38b6c1b9d6f23e829ba0a3649974f90abc4349cfd869ca4b
description: The Customer 360 Data Model engagement subject defines interactions with a party. Example interactions are speaking to a customer over the phone or receiving a customer email.
products:
  - Data 360
release: "264"
---
# Engagement Data Model

The Customer 360 Data Model engagement subject defines interactions with a party. Example interactions are speaking to a customer over the phone or receiving a customer email.

The engagement subject area includes the Individual, Contact Point, Device, and Email Engagement data model objects (DMOs).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54451e44">ENGAGEMENT OVERVIEW</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54451e47">Email Engagement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ENGAGEMENT OVERVIEW" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54451e44 "><a name="c360_a_engagement_data_model__image_u23_q4q_vdc"><!-- --></a>
              <div style="text-align:left;"><img style="width:300px;" id="c360_a_engagement_data_model__image_u23_q4q_vdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_EngagementOverview_DataModel_082824_zh.png" alt="small engagement overview data model diagram"></div>
              <p style="margin-bottom:0;">For more details and a larger image, visit the <a href="https://developer.salesforce.com/docs/platform/data-models/guide/engagement.html" target="_blank">Data Model Gallery</a>.</p>
            </td>

            <td data-label="Email Engagement" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54451e47 "><a name="c360_a_engagement_data_model__image_cqw_l4q_vdc"><!-- --></a>
              <div style="text-align:left;"><img style="width:300px;" id="c360_a_engagement_data_model__image_cqw_l4q_vdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_EmailEngagement_DataModel_082824_zh.png" alt="small engagement overview data model diagram"></div>
              <p style="margin-bottom:0;">For more details and a larger image, visit the <a href="https://developer.salesforce.com/docs/platform/data-models/guide/email-engagement.html" target="_blank">Data Model Gallery</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

These DMOs are represented in the engagement subject area.

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Device | A Data 360 DMO for an electronic device that generates signals you want to track, such as a refrigerator, watch, or car. | [Device DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicedmo-dmo.html) |
| Device Application Engagement | A Data 360 DMO for device engagement data, such as mobile app usage. | [Device Application Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationengagementdmo-dmo.html) |
| Device Application Template | A Data 360 DMO for a reusable message format for device applications. | [Device Application Template DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.html) |
| Email Engagement | A Data 360 DMO for email engagement data captured from multiple data sources. | [Email Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementdmo-dmo.html) |
| Email Template | A Data 360 DMO for a reusable email message format that you can personalize for an individual, segment, or other audience. | [Email Template DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.html) |
| Engagement Topic | A Data 360 DMO for engagement topics, such as campaigns or promotions. | [Engagement Topic DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementtopicdmo-dmo.html) |
| Product Browse Engagement | A Data 360 DMO for product browsing activity, such as searches and product list views. | [Product Browse Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productbrowseengagementdmo-dmo.html) |
| Product Order Engagement | A Data 360 DMO for online shopping order data. | [Product Order Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productorderengagementdmo-dmo.html) |
| Shopping Cart Engagement | A Data 360 DMO for shopping cart activity, such as adding or removing items. | [Shopping Cart Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.html) |
| SMS Template | A Data 360 DMO for a reusable SMS message format. | [SMS Template DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.html) |
| Web Search Engagement | A Data 360 DMO for web search engagement data. | [Web Search Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websearchengagementdmo-dmo.html) |
| Website Engagement | A Data 360 DMO for website engagement data, such as views and clicks. | [Website Engagement DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websiteengagementdmo-dmo.html) |

#### See Also

- [_Salesforce Help_: Marketing Cloud Engagement Data Bundle Information](https://help.salesforce.com/s/articleView?id=data.c360_a_mc_bundle_data_categories.htm&release=264.0.0&type=5 "When ingesting data from Marketing Cloud Engagement, Data 360 creates data streams and data lake objects (DLOs) for each starter bundle, along with schema and mappings to data model objects (DMOs).")