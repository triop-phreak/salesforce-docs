---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763023037264156252db031cbb3e0e200e80494dc042f77b8cf3e3c2a9f1f109
title: Mobile App Configuration for Data Change Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_dbschema_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_dbschema_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61dad5138bf9286775432689bf211f22c51325cea984a0dcbb35db267600e585
description: Configure object metadata settings for the supported Data Change Request objects. Generate a metadata cache to package the configuration into a downloadable metadata cache that the iPad uses for online and offline access.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Data Change Request

Configure object metadata settings for the supported Data Change Request objects. Generate a metadata cache to package the configuration into a downloadable metadata cache that the iPad uses for online and offline access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65227e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65227e64 ">To set up and configure Data Change Request features and objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65227e64 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

When you [create object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") for Data Change Request objects, make sure that you select the type as mentioned in the table.

 
| Object | Type |
| --- | --- |
| DbSchema\_LifeSciDataChangeDef | Configuration |
| DbSchema\_LifeSciDataChgDefRecType | Configuration |
| DbSchema\_LifeSciDataChgPersonaDef | Configuration |
| DbSchema\_LifeSciDataChangeRequest | Data |
| DbSchema\_LifeSciDataChgDefMngFld | Data |
| DbSchema\_UserAdditionalInfo | Data |
| DbSchema\_LifeSciCountry | Data |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important After you create these configurations, make sure to generate a metadata cache. This step is important because it makes sure that the iPad accesses the latest metadata definitions, including any schema changes for supported objects.