---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18b098bfbb3018a5ca8e4c57952111fbd3047e9d2f4a9fde73e6b453d9b0d718
title: Security for Omnistudio Data Mappers and Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_security_for_dataraptors_and_integration_procedures_48147.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures_48147.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a66a0e4c0c8fd078534ea635c7ccc4bc1803f8e4166b7ec2df145a5ca6c3f04
description: You can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.
products:
  - Omnistudio
release: "264"
---
# Security for Omnistudio Data Mappers and Integration Procedures

You can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important

[Guest Users](https://help.salesforce.com/articleView?id=networks_public_access.htm&language=en_US), also called anonymous users, cannot access any records by default. Criteria-based Sharing Rules grant them read-only access. This affects all Salesforce orgs. For details, see [Guest User Record Access Development Best Practices](https://www.learnexperiencecloud.com/s/article/Guest-User-Record-Access-Development-Best-Practices).

[Sharing Rules](https://help.salesforce.com/articleView?id=xcloud.security_about_sharing_rules.htm&type=5&language=en_US) grant access. No additional configuration is necessary for this expanded access.

You can use Salesforce [Sharing Settings](https://help.salesforce.com/articleView?id=managing_the_sharing_model.htm&amp;type=0&language=en_US) to secure access to Data Mappers and Integration Procedures. If you use [caching](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_48057.htm&release=264.0.0&type=5 "Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Scale Cache in Omnistudio with standard runtime. Each serves a distinct purpose and comes with specific configuration considerations."), you must set CheckCachedMetadataRecordSecurity to true as described here.

You can allow access to a Data Mapper or Integration Procedure based on the Custom Permissions enabled in a user's Salesforce [Profiles](https://help.salesforce.com/articleView?id=admin_userprofiles.htm&language=en_US) or [Permission Sets](https://help.salesforce.com/articleView?id=perm_sets_overview.htm&language=en_US).

For Salesforce access basics, see [Control Who Sees What](https://help.salesforce.com/articleView?id=security_data_access.htm&language=en_US), [Who Sees What — Overview Video](http://salesforce.vidyard.com/watch/kXk6BaNlWJP27UyFO8vNUg), and [Salesforce Data Security Model - Explained Visually](https://developer.salesforce.com/blogs/developer-relations/2017/04/salesforce-data-security-model-explained-visually)

Sharing Settings, Sharing Sets, Profiles, and Permission Sets control access to Data Mappers and Integration Procedures as object records.

If you’re using the Omnistudio standard designer, and if the user has the View Encrypted Data permission, the classic encrypted fields are shown in plain text for that user by default. However, if you are using Omnistudio managed package designer, you must enable EnforceDMFLSAndDataEncryption in the Omni Interaction Configuration to enforce this behavior.

To enable EnforceDMFLSAndDataEncryption in the Omni Interaction Configuration, follow these steps: From Setup, search and open Omni Interaction Configuration. Click **New Omni Interaction Configuration**, enter EnforceDMFLSAndDataEncryption for both name and label, set the value to true, and save your changes.

- **[Configure Omnistudio Data Mapper and Integration Procedure Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_dataraptor_and_integration_procedure_security_settings_48178.htm&release=264.0.0&type=5)**  
    You can change settings for Data Mapper and Integration Procedure security in Setup.
- **[Omnistudio Data Mapper and Integration Procedure Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_and_integration_procedure_security_settings_48215.htm&release=264.0.0&type=5)**  
    These settings affect Data Mapper and Integration Procedure security.
- **[Syntax of the Required Permission Property](https://help.salesforce.com/s/articleView?id=xcloud.os_syntax_of_the_required_permission_property_48272.htm&release=264.0.0&type=5)**  
    Omnistudio Data Mappers and Integration Procedures have a Required Permission property, which determines who has runtime access. You can specify roles, profiles, permission sets, custom permissions, or any combination. If Required Permission is blank, any user can run the Data Mapper or Integration Procedure unless the DefaultRequiredPermission property is set.
- **[Implement the VlocityRequiredPermissionCheck Class](https://help.salesforce.com/s/articleView?id=xcloud.os_implement_the_vlocityrequiredpermissioncheck_class_48297.htm&release=264.0.0&type=5)**  
    For the DefaultRequiredPermission setting to work, you must implement the VlocityRequiredPermissionCheck class manually because Salesforce handles classes in managed and unmanaged packages differently. This class doesn't work properly if it's included in the Vlocity managed package.