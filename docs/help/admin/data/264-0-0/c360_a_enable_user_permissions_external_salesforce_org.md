---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2638fdd4f345a6369bd840d4f15014983e68fab4de468ee9725f8096a98c0b8b
title: Salesforce CRM Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_user_permissions_external_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6a058c14ec0fab452fc2739d3a24dd3788d1564dbcf88096863b30167e7e41
description: When you connect to an org, the Data Cloud Salesforce Connector permission set is created to allow access to Data 360 objects and fields. You can edit the Data Cloud Salesforce Connector permission set to meet your organization’s needs.
products:
  - Data 360
release: "264"
---
# Salesforce CRM Permissions

When you connect to an org, the Data Cloud Salesforce Connector permission set is created to allow access to Data 360 objects and fields. You can edit the Data Cloud Salesforce Connector permission set to meet your organization’s needs.

- View All Records, Modify All Records, and View All Fields permissions are object permissions. View All Records and View All Fields must be granted on objects and fields to ingest data. View All Fields is enabled by default. Users with the View All Fields user permission can view all fields and field data for all objects, regardless of assigned field permissions.
- View All Records isn't enabled by default. This permission is required to enable the Query All Fields permission, which grants users access to content files and objects.
- Users with the View All Data or Modify All Data user permission can view or modify all apps and data, even if the apps and data aren’t shared with them.
- Data 360 uses a system user called the Platform Integration User. Permissions granted through permission sets to this user determine the data you retrieve from Data 360.
- Grant permissions on related objects even if you don’t ingest the related objects into Data 360. Ingested objects that reference related objects need permissions to access the related object information and create a data stream.
- Starting In the Winter ’25 release:
    - The Data Cloud Salesforce Connector permission set includes the View All Data permission enabled by default for new orgs. For existing Data Cloud Salesforce Connector permission sets, you can manually apply the View All Data permission or set the object permissions one at a time.
    - The name of the `sfdc_c360a_sfdctrust_permSet` API has been changed to `sfdc_a360_sfcrm_data_extract`. This is an internal API, but it's displayed on the details page for the Data Cloud Salesforce Connector permission set. Any scripts that use the retired `sfdc_c360a_sfdctrust_permSet` API name will return 0 after you upgrade to Winter ’25.
- Access to the SurveyQuestionResponse object is controlled by the SurveyResponse object. To enable data ingestion for the Survey object, grant View All Records or Modify All Records permissions for the SurveyResponse object.
- Changes to permission sets in your Salesforce CRM org can impact the default behavior of your data bundles in Data 360.
- To allow users to access tasks and events, enable the Access Activities system permission in the Data Cloud Salesforce Connector permission set.

- **[Enable Object and Field Permissions for CRM Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&release=264.0.0&type=5)**  
    You can edit the Data Cloud Salesforce Connector permission set to allow ingestions of objects and fields into Data 360.
- **[Enable Permissions for CRM Streaming](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_permissions_for_crm_streaming.htm&release=264.0.0&type=5)**  
    For CRM streaming, set these system and user permissions.
- **[Enable Permissions to Ingest Salesforce Classic Encrypted Salesforce CRM Objects and Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org_encrypted.htm&release=264.0.0&type=5)**  
    Values in Salesforce Classic custom encrypted fields ingested from connected Salesforce CRM org are masked in Data 360 by default. You can opt to ingest them as unmasked values instead.
- **[Salesforce Commerce Object Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_salesforce_commerce_object_perms.htm&release=264.0.0&type=5)**  
    When you enable object and field permissions for Salesforce Commerce objects, object names can differ under the connector integration permission sets.

#### See Also

- [_Salesforce Help_: Ingest Classic Encrypted Salesforce CRM Objects and Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org_encrypted.htm&release=264.0.0&type=5 "Values in Salesforce Classic custom encrypted fields ingested from connected Salesforce CRM org are masked in Data 360 by default. You can opt to ingest them as unmasked values instead.")
- [_Salesforce Help_: Add a Source Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_new_source_fields.htm&release=264.0.0&type=5 "After your schema is created in Data 360, you can add source fields to the data stream as needed. When you add a field to an object in a connected Salesforce CRM org, make sure that the correct permissions are set for the field.")