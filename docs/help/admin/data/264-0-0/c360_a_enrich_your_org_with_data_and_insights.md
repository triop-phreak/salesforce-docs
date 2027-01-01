---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de6ca1ec99b0bac67b9f7d2c1308907257182967a5d47a430706e5610fb053f
title: Enrich Your Org with 360 Data and Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enrich_your_org_with_data_and_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f798d489d9fd02931e80b26a710ab615e2f65b00eb9cada906796d29df973788
description: Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.
products:
  - Data 360
release: "264"
---
# Enrich Your Org with 360 Data and Insights

Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

You can add information from Data 360 to your Salesforce CRM record pages using enrichments. There are three types of enrichments.

- Related Lists—Related lists show information for DMO objects. DMO objects have a 1-to-many relationship to a Data 360 Individual or Unified Individual object. For example, a contact can have many email engagements. With a related list, you can see all of the email engagements across your enterprise for your contact.
- Direct-DMO Related Lists—Direct-DMO related lists show information from any DMO that's connected to the Salesforce object through a direct relationship. The direct relationship doesn't require identity resolution to be completed for the DMO. For example, a Vehicle object in Automotive Cloud can have a related list of Vehicle Telematics Event DMO records from Data 360.
- Copy Fields—Copy Fields show field data copied from objects with a 1-to-1 relationship to a Data 360 Individual, Unified Individual, Data 360 Account, or Unified Account DMO. CIO objects must have a single Individual ID as the dimension or be a multi-dimensional aggregatable CIO.

Watch this video to learn more about enrichments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note This topic includes steps found in multiple products and requires different roles to complete. Look for the ![bookmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png)Enrichments link at the end of each task to return to this page.

- **[Enrichment Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations.htm&release=264.0.0&type=5)**  
    Learn vital information about security, data storage, cost, deletion, and other considerations before you create enrichments to use Data 360 data in your org.
- **[Billing Considerations for Data 360 Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations_cost.htm&release=264.0.0&type=5)**  
    Usage of enriched related lists and copy field enrichments impacts credit consumption.
- **[Create a Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_enrichment.htm&release=264.0.0&type=5)**  
    Add information from Data Cloud DMOs to record pages in your org, so you can show information and interactions from multiple systems, orgs, or business units in a related list.
- **[Create a Permission Set for a Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_permset.htm&release=264.0.0&type=5)**  
    Control which users can see a related list enrichment by assigning them to a permission set that has access to the Data Cloud data space.
- **[Delete a Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_related_list_enrichment.htm&release=264.0.0&type=5)**  
    Delete a related list enrichment so that data from Data 360 can’t be queried.
- **[Create a Direct-DMO Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_direct_dmo_enrichment.htm&release=264.0.0&type=5)**  
    Add information to a Salesforce object related list from a Data Cloud DMO by using a direct relationship between the DMO and the Salesforce object. The direct relationship doesn't require that you complete identity resolution for the DMO. For example, a Vehicle object in Automotive Cloud can have a related list of Vehicle Telematics Event DMO records from Data Cloud.
- **[Delete a Direct-DMO Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_related_list_direct_dmo_enrichment.htm&release=264.0.0&type=5)**  
    Delete a related list enrichment that's based on a direct relationship between a DMO and a Salesforce object.
- **[Build and Deploy Related List Enrichments from a Data Cloud Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_rl_enrich_deploy_sandbox.htm&release=264.0.0&type=5)**  
    In a Data Cloud sandbox, build new related list enrichments or modify the existing ones that are automatically generated. After you finish testing your enrichments, package them in a data kit and deploy it to production using change sets.
- **[Create a Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_copy_field_enrichment.htm&release=264.0.0&type=5)**  
    Add information from Data 360 data model objects (DMO) to record pages in your org, so you can show information and interactions from multiple systems, orgs, or business units in a related list.
- **[Delete a Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_copy_field_enrichment.htm&release=264.0.0&type=5)**  
    Delete a copy field enrichment to stop updating your data from Data Cloud.
- **[Copy Field Enrichment Matching](https://help.salesforce.com/s/articleView?id=data.c360_a_copy_field_enrichment_matching.htm&release=264.0.0&type=5)**  
    Copy Field enrichments enhance the records in your org by adding data from other data sources. To avoid returning data that isn’t relevant to the records in your org, the enrichment matches data from your org to data in Data Cloud. How the data is matched determines what data is returned.
- **[Syncing Copy Field Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_syncing_copy_field_enrichments.htm&release=264.0.0&type=5)**  
    Learn how data is copied and synced between Data 360 and your org for copy field enrichments. Get tips for troubleshooting data syncing and changing enrichments.
- **[Build and Deploy Copy Field Enrichments from a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_copy_field_enrichment_deploy_sandbox.htm&release=264.0.0&type=5)**  
    Use Data Kits and Change Sets to package and deploy tested copy field enrichments from your Data 360 sandbox to a production environment.
- **[Enrichment Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_troubleshooting.htm&release=264.0.0&type=5)**  
    Diagnose issues with enrichments and fix them.
- **[Configure the Data 360 Engagement Timeline Widget](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_engagement_timeline_widget.htm&release=264.0.0&type=5)**  
    The Data 360 engagement timeline widget shows engagement data in a chronological format on Account, Contact, Lead, and Person Account records. Configure up to 10 types of engagements at once, and your users can sort them newest or oldest first.
- **[Configure the Data 360 Unified Profile Widget](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_unified_profile_widget.htm&release=264.0.0&type=5)**  
    The Data 360 unified profile widget allows you to show unified record data from multiple sources, along with summaries and calculated insights.

#### See Also

- [_Trailhead_: Data 36 Enrichments](https://trailhead.salesforce.com/content/learn/modules/data-cloud-enrichments)

## Step 1: Create a Data Space

You need access to a data space to create enrichments. If you need access to a data space or need one to be created, your Data 360 admin can help. If you have multiple data spaces, it's important to understand which data space includes the information that you want to share for your contact and lead records. For example, if each data space is assigned to a different business unit, you want to select the data space that aligns with your business unit.

1. Data Cloud architect—[Create a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&release=264.0.0&type=5 "Every Data Cloud org is created with a default data space. Until you create other data spaces, all Data Cloud objects are mapped to the default data space. To segregate your brand, region, or department data and services, create more data spaces.") in Data 360 (10 minutes)
2. Data Cloud architect—Identify the version of data spaces that you’re using, and assign permissions.
    
    You can check that you have the right permissions by opening Setup and looking for Data 360 Related Lists and Data 360 Copy Fields in the menu. If you can see these items, you can create enrichments.

## Step 2: Create a Unified Individual or Unified Account and Calculated Insights

You must have a Unified Individual or Individual DMO to create a related list. You must have a Unified Individual DMO or a calculated insight object to create a copy field enrichment. Any data that you want to use in your org must be associated with a Unified Individual.

1. Data Cloud architect—[Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&release=264.0.0&type=5 "Identity resolution is the processing engine that generates unified profiles from source profile data stored in Data 360. Unified profiles act as a system of reference to unlock our source data. Understand how and when source profiles are processed and what you can do with unified profile output.") (Time to complete depends on the number of records to be processed)
2. Data Cloud architect—Create Calculated Insights (5 minutes per insight)

## Step 3: Configure Integration User Field Permissions for Copy Fields

You must have fields in your org to copy data into. If you don’t want to overwrite existing data or you don’t have an existing field, you must create a field. Before starting this task, make sure that you created all the fields that you want to copy into. A Salesforce admin for your org must set integration permissions for all fields. This task takes about 5 minutes, unless you have a large number of fields that you want to copy.

1. From Setup, in the Quick Find box, enter Permission Sets, and then open **Customer 360 Data Platform Integration**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note At least one data action and data action target must exist for this permission set to be visible. If you can't find the permission set, create an enrichment and return to this task.
2. In the Find Settings box, enter the name of the object that you want, and select it from the list. Click **Edit**, and scroll to the Object Permissions section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note For more information about the supported objects for copy fields, see [Enrichment Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations.htm&release=264.0.0&type=5 "Learn vital information about security, data storage, cost, deletion, and other considerations before you create enrichments to use Data 360 data in your org.").
3. Set the object permissions.
    - For all objects except products, in the Object Permissions section, click **Edit**, and then select **Read**, **Edit**, **Delete**, **View All Records**, and **Modify All Records**.
    - If you added object permissions for orders, also add these permissions for contracts: **Read** and **View All Records**.
    - For products, the object permissions don't include **Modify All Records** and **View All Records**. In the Object Permissions section, click **Edit**, and then select **Read**, **Edit**, and **Delete**.
4. For all objects, set the field permissions. In the Field Permissions section, select **Edit Access** for the fields that you want to copy in Field Permissions.
5. Save your changes.
6. For ideas, price books, article types, and products, update the sharing rule settings to public read/write. For more information about sharing rule settings, see [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US) in Salesforce Help.
    1. In the Quick Find box, enter Sharing Settings, and then click **Sharing Settings**.
    2. In Organization-Wide Sharing Defaults, click **Edit**.
    3. For your object, select **Public Read/Write** in the Default Internal Access column.
    4. Save your changes.

## Step 4: Configure Enrichments

Configure enrichments in Setup and automatically add them to your page layout.

1. Org admin—[Create a Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_enrichment.htm&release=264.0.0&type=5 "Add information from Data Cloud DMOs to record pages in your org, so you can show information and interactions from multiple systems, orgs, or business units in a related list.") (15 minutes)
2. Org admin—[Create a Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_copy_field_enrichment.htm&release=264.0.0&type=5 "Add information from Data 360 data model objects (DMO) to record pages in your org, so you can show information and interactions from multiple systems, orgs, or business units in a related list.") (15 minutes)
    
    If you’re overwriting data in existing fields, create a record triggered workflow to make sure that data entered into the field is ingested before it’s overwritten.

## Step 5: Customize Your Page Layout

To make sure that you successfully added the related list to your Lead or Contact record page, check your page layout

Org admin—[Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US) (5 minutes)