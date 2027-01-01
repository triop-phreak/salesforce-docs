---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b913e39f334a4f5bb5738370efc29fc17c7c4a1b233a3a501ceaa8bc9a545efc
title: Mobile Configuration for Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_mobile_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_mobile_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69b2fb4ee34094e85dfe7dd8a57736f037e9f96f38b517f9ac1630f9aa21675
description: Configure the object metadata cache for supported store check objects and generate a metadata cache to make sure that your sales reps can access the Store Check execution page in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Mobile Configuration for Store Check

Configure the object metadata cache for supported store check objects and generate a metadata cache to make sure that your sales reps can access the Store Check execution page in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50132e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50132e64 ">To set up mobile configuration for store check:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50132e64 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

Here are the objects that need object metadata cache configuration.

  
| Name | Type | Where Clause |
| --- | --- | --- |
| Visit | Data | NA |
| Account | Data | NA |
| Product | Data | NA |
| Assortment | Data | UsageType='StoreCheck' |
| Assortment Product | Data | NA |
| Store Assortment | Data | AssortmentId IN (Select Id from Assortment WHERE UsageType='StoreCheck') |
| Retail Store Kpi | Data | NA |
| Product Territory Availability | Data | TerritoryId = '{USER.TERRITORYID}' |
| Product Territory Detail Availability | Data | TerritoryId = '{USER.TERRITORYID}' AND IsActive = true AND UsageType = 'LifeSciences' AND Purpose = 'Visit' |
| Life Sciences Product Account Restriction | Data | NA |
| Assessment Task Definition | Data | NA |
| Assessment Task Indicator Definition | Data | NA |
| Assessment Indicator Definition | Data | NA |
| Assessment Indicator Defined Values | Data | NA |
| Action Plan Template | Data | NA |
| Action Plan Template Version | Data | NA |
| Action Plan Template Item | Data | NA |
| Action Plan Template Item Value | Data | NA |
| Action Plan Template Assignment | Data | NA |
| Retail Visit KPI | Data | NA |
| Assessment Indicator Values | Data | NA |
| Assessment Task | Data | NA |
| Action Plan | Data | NA |
| Action Plan Item | Data | NA |
| Image | Data | NA |
| Content Document | Data | NA |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If needed, use these Salesforce Object Query Language filter conditions when you create the object metadata cache configuration. The filter conditions shown aren't mandatory for every object.

For more information about creating an object metadata cache configuration, see [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

- Make sure that Product Territory Availability, Product Territory Detail Availability, and Life Sciences Product Account Restriction sync successfully. These objects control which products appear during a store check. If they don't sync, the product list is empty. Configure Life Sciences Product Account Restriction only if your org uses account-level product restrictions.
- Field reps author Retail Visit KPI, Assessment Indicator Values, Assessment Task, Action Plan, Action Plan Item, Image, and Content Document on iPads. Configure the object metadata cache configurations for these objects with write access.
- Give the field rep profile access to the Image object. When you create the object metadata cache configuration for the Image object, set the attachment download method to **Background**, not Cache. If it's set to Cache, a photo that a field rep captures during a store check can sync successfully but won't be visible after the device syncs.

To apply an object metadata cache configuration to your mobile app, generate a metadata cache. The mobile app uses this metadata cache to sync with your Salesforce org, enabling users to access Customer Engagement features in both online and offline modes. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).