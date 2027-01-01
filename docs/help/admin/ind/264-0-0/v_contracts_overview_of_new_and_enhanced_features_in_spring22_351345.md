---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 263e0e8b31c10ef122adab19d61aaebbdcc2c60c12b8cb1e960b05165f2a2a3f
title: Overview of New and Enhanced Features in Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_spring22_351345.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_spring22_351345.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae159dcb62ec0b7e6022f4e6f7b0a1ec2eabb3b103bec2296a6b587cf553163b
description: This section provides a summary of new features and enhancements in the Spring '22 release of Contract Lifecycle Management. It includes enable server-side document generation, provide CLM and DocGen users more access with permission set licenses for Vlocity Insurance and Vlocity Health, sample permission sets for Vlocity Insurance and Vlocity Health, provide users more access with permission set licenses for Salesforce Industries Communications, Media, and Energy, and sample permission sets and permission set groups for Salesforce Industries Communications, Media, and Energy.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Spring '22

This section provides a summary of new features and enhancements in the Spring '22 release of Contract Lifecycle Management. It includes enable server-side document generation, provide CLM and DocGen users more access with permission set licenses for Vlocity Insurance and Vlocity Health, sample permission sets for Vlocity Insurance and Vlocity Health, provide users more access with permission set licenses for Salesforce Industries Communications, Media, and Energy, and sample permission sets and permission set groups for Salesforce Industries Communications, Media, and Energy.

## Enable Server-Side Document Generation

System administrators can now enable the server-side document generation feature for new customers who have Document Generation licenses auto-provisioned. Document Generation licenses are auto-provisioned only for new customers who have purchased the new Salesforce SKUs post 17 May 2022, and installed the Salesforce Industries Spring '22 package. Existing customers upgrading to Spring '22, must continue to contact the Salesforce Support to enable the server-side document generation feature.

**How:** From Setup, the system administrator can configure the document generation setting. For more information, see [Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").

## Provide Users More Access with Permission Set Licenses for CME

Starting Spring '22, new Salesforce Industries Communications, Media, and Energy customers can use permission set licenses to incrementally extend the functionality of user licenses. CPQ, EPC, DC, OM, CLM, and DocGen offer permission set licenses for Salesforce Industries Communications, Media, and Energy. With permission set licenses, you can assign more permissions to users than what their user license supports.

Permission set licenses are available only for new customers who have purchased the new Salesforce SKUs post 17 May 2022, and installed the ​Salesforce Industries Communications, Media, and Energy Spring '22 package. Existing customers upgrading to Spring '22 continue using managed package licenses. However, existing customers upgrading to Spring '22 can migrate from managed package licenses to permission set licenses during contract renewal.

**How:** Install the Spring '22 ​Salesforce Industries Communications, Media, and Energy package. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Go to the permission set licenses related list, click the name of the permission set license, and then assign users. View users to see and modify current assignments.

**See Also**

- [CLM and DocGen Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_permission_sets_365036.htm&release=264.0.0&type=5 "Permission set licenses incrementally provide user-level functionality for individual users. Permission sets are a collection of settings and permissions that give users access to various tools and functions.")
- [Permission Set Licenses](https://help.salesforce.com/s/articleview?id=platform.users_permissionset_licenses_overview.htm&type=5)
- [Permission Sets Reference](https://help.salesforce.com/s/articleview?id=ind.comms_t_permission_sets_reference_244038.htm&type=5)

## Sample Permission Sets and Permission Set Groups for CME

Use the sample permission set groups to bundle permission sets together based on user job functions. The sample permission sets give your users access to only those features that are essential for performing their tasks, such as read-only access or create and edit record access. Each permission set grants a different level of access to a different set of objects and fields. You can customize the permission sets. Salesforce recommends sample permission sets and sample permission set groups for CME to easily grant the right access to your users.

**Who:** Sample permission sets and permission set groups can be used by existing and new customers using either managed package licenses or permission set licenses.

**How:** You can download the sample permission sets for the [Communications cloud](https://github.com/salesforce-industries-process-library/communications-cloud).

## Known Issues

**Issue Related to Apex Classes in the Sample Permission Sets**

The list of Apex classes in the sample permission sets isn't comprehensive.

- **[Provide CLM and DocGen Users More Access with Permission Set Licenses for Vlocity Insurance and Vlocity Health](https://help.salesforce.com/s/articleView?id=ind.v_contracts_provide_clm_and_docgen_users_more_access_with_permission_set_licenses_for_vlocity_insurance_and_vlocity_health.htm&release=264.0.0&type=5)**  
    Starting Spring ’22, new customers can use permission set licenses to incrementally extend the functionality of user licenses. CLM, and DocGen offer permission set licenses for Vlocity Health and Vlocity Insurance. With permission set licenses, you can assign more permissions to users than what their user license supports.
- **[Sample Permission Sets for Vlocity Insurance and Vlocity Health](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_permission_sets_for_vlocity_insurance_and_vlocity_health.htm&release=264.0.0&type=5)**  
    Use the sample permission sets to give your users access to only those features that are essential for performing their tasks, such as read-only access or create and edit record access. Each permission set grants a different level of access to a different set of objects and fields. You can customize the permission sets. Salesforce recommends sample permission sets for Vlocity Insurance and Vlocity Health to easily grant the right access to your users.