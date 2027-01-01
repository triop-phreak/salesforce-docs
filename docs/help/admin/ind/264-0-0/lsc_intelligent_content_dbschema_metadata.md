---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe47aae80d082d0532e809b1c6416682355bd928d625883ec84653fa01910877
title: Mobile App Configuration for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_dbschema_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_dbschema_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e873079fe13afb2ab9803de06ca09697cad1b07dc2c544107644d70004aeca64
description: Set up object metadata cache configurations for Life Sciences presentation objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Presentations

Set up object metadata cache configurations for Life Sciences presentation objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216192e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216192e64 ">To set up Life Sciences Customer Engagement data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216192e64 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

To enable offline access and improve performance for the objects that support presentations in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

 
| Object | Type |
| --- | --- |
| ContentDocument | Data |
| ContentDocumentLink | Data |
| ContentVersion | Data |
| LifeSciMarketableProduct | Data |
| Presentation | Data |
| PresentationPage | Data |
| PresentationLinkedPage | Data |
| PresentationPageProduct | Data |
| ProductGuidance | Data |
| Survey | Data |
| Topic | Data |
| TopicAssignment | Data |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important After you create these configurations, you must generate a metadata cache. This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")