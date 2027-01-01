---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea420564d7a6e53ba438d0cb8339f65b45cbb9698cc5819b286204c10ec67c89
title: Deploy and Set Up the CMS Base Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_base_data_kit_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3072b8f4831252dec2c9479067cda57f13507703b5d7ed56ab07c58ec219e68c
description: Deploy and configure the CMS Base data kit to support semantic and AI-powered search. Deploy the data kit in a specific data space, and then configure settings, such as transform frequency and search indexes. Data 360 ingests content metadata from Salesforce CMS to power these AI-driven search experiences.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Deploy and Set Up the CMS Base Data Kit

Deploy and configure the CMS Base data kit to support semantic and AI-powered search. Deploy the data kit in a specific data space, and then configure settings, such as transform frequency and search indexes. Data 360 ingests content metadata from Salesforce CMS to power these AI-driven search experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7680e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7680e69 ">To deploy a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7680e69 ">Data Cloud Architect permission set </td>

          </tr>
        </tbody>
      </table>

Before you deploy the data kit, make sure that Data 360 is set up for your org. See [Get Started Using Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US) and [Set Up a CRM Salesforce Org Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US).

Keep these considerations in mind.

- Only content metadata, such as the title, description, or image alt text, is ingested into Data 360.
- You can’t deploy the CMS Base data kit in a [companion org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&language=en_US).
- To ingest content metadata into Data 360 from third-party CMS or a digital asset management (DAM) system, use a [Data 360 connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html).

- **[Update Search Indexes for the CMS Base Data Kit to Include Multilingual Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_search_indexes.htm&release=264.0.0&type=5)**  
    Update the search indexes associated with the CMS Base data kit so that they include multilingual CMS content. The search indexes enable AI agents to use semantic search for content in multiple languages. To update the search indexes, delete them and then reenable the search indexes setting on the CMS Base Data Kit page in Setup.

## Deploy the CMS Base Data Kit

When you deploy the CMS Base data kit, Data 360 immediately starts to ingest your CMS content.

When you deploy the data kit in a data space for the first time, the 2.0 version gets deployed. If the 1.0 data kit is deployed, deploy again to get the 2.0 version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note If your org has Marketing Cloud Next and the Marketing Setup Objects data kit, you can get duplicate data when you deploy the CMS Base data kit. Both data kits ingest some of the same data model objects and use the same data streams.

1. From Setup, in the Quick Find box, enter CMS and select **CMS Base Data Kit.**
2. Select a data space.
3. In the Deploy section, review CMS Content Bundle details. As part of this bundle, the user permission Salesforce CMS Integration gets added to the Data Cloud Salesforce Connector permission set.
4. To enable search indexing for content taxonomy after deployment, which improves semantic search, include the Content Taxonomy bundle.
    
    When you include this bundle in the 2.0 data kit,
    
    - The user permission View Content Taxonomy gets added to the Data Cloud Salesforce Connector permission set.
    - The bundle includes the transform sfm\_ContentTaxonomyTermExpandedTransform.
    - When you enable search indexes after deployment, Salesforce builds a search index of CMS content taxonomy terms.
5. Click **Deploy**.

Deploying the CMS Base data kit can take at least 40 minutes. Start a deployment of the data kit in only one data space at a time.

After deployment, return to the CMS Base Data Kit setup page to configure more settings.

## Configure Data Transform Frequency and Other Settings

After deployment, when a user creates, updates, deletes, or publishes content in CMS, these updates sync with Data 360 based on the data transform schedule. Create a search index and configure other settings such as data lake object (DLO) filters depending on your org’s needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note When you schedule transforms, to keep records and search indexes up to date, schedule the transforms to run more frequently. We recommend that you run them hourly. If you prefer not to schedule transforms, run them manually.

The cost for data transforms depends on the number of records processed during each transform. For more information about costs, see [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&language=en_US).

1. Select a simple transform frequency that applies to all the transforms related to the CMS Base data kit (1). Those transforms are:
    
    - sfm\_ManagedContentRelationshipTransform
    - sfm\_ManagedContentVariantDeliveryTransform
    - sfm\_ManagedContentDeliveryTransform
    - sfm\_ManagedContentVariantTransform
    - sfm\_ManagedContentTransform
    - sfm\_ContentTaxonomyTermExpandedTransform (data kit version 2.0 only)
2. (Optional) To configure a custom schedule for a transform, go to Data 360 Data Transforms. For more information, see [Schedule a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&language=en_US).
3. To support semantic search and other AI-powered features, turn on Search Indexes (2).
    
    For more information about Data 360 search indexes, see [Create a Hybrid Search Index with Advanced Setup.](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&language=en_US)
4. (Required for orgs with Marketing Cloud Next) Add business unit filters for data lake objects (DLOs).
    1. Click **Go to Business Units Setup**.
    2. On the Marketing Cloud Basic Settings page, under Business Units, select a business unit from the menu.
    3. In the Business Unit Data Alignment section, click **Add DLO Filters**.
    4. Open the **By Data Space ID** tab. Click **Add Filters**.
5. Save your changes (3).

![The CMS Base Data Kit setup page with steps highlighted in the “After You Deploy” section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_base_data_kit_setup_after_deploy.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note

After you save these settings with search indexes enabled, Salesforce deploys the CMS Base Search data kit and builds these search indexes.

- The `Electronic_Media_Sfdc` search index includes electronic media content in multiple languages.
- The `Digital_Content_Sfdc` search index includes text-based content in multiple languages except for the brand content type.
- If you included the Content Taxonomy Bundle in the deployment, Salesforce builds `ContentTaxonomyTerm_Expnd_Sfdc`, which is a search index of CMS content taxonomy terms.

To uninstall the CMS Base data kit from any data space, go to Data 360 Setup. First uninstall the CMS Base Search data kit, and then uninstall the CMS Base data kit. If you deployed the CMS Base data kit in multiple data spaces, uninstalling it from one data space removes data transforms from all data spaces.

#### See Also

- [Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&language=en_US)
- [Uninstall a Deployed Data Kit in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_uninstall_data_kit.htm&language=en_US)
- [_Data 360 DMO and Mapping Guide_: CMS Base Data Bundle](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/CmsBase.html)
- [_Data 360 DMO and Mapping Guide_: Standard DMOs](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entity-interface-dmos-introduction.html)