---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e2d326dd65309130fe17daac459c31d6864b9938cb8cfb3d08e4aa2214cfff
title: Set Up and Configure the Order Visibility Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 541a70f7e5c9b4c801b5b3ca42c2365a4ea633be400b0b23cdcd82d109ce69a3
description: To configure the Order Visibility prebuilt app, first install the Order Visibility package in your Salesforce org. Then, export the Order Visibility OmniStudio components from your Learning trial org and import them to your Salesforce org. In your Salesforce org, add the preconfigured flexcard to the Service Console for Manufacturing and your Experience Cloud site. Provide the appropriate level of access to your internal and external users.
products:
  - Manufacturing
release: "264"
---
# Set Up and Configure the Order Visibility Prebuilt App

To configure the Order Visibility prebuilt app, first install the Order Visibility package in your Salesforce org. Then, export the Order Visibility OmniStudio components from your Learning trial org and import them to your Salesforce org. In your Salesforce org, add the preconfigured flexcard to the Service Console for Manufacturing and your Experience Cloud site. Provide the appropriate level of access to your internal and external users.

- **[Prerequisites for Using Order Visibility Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_prerequisites.htm&release=264.0.0&type=5)**  
    Review these prerequisites before you deploy and use the Order Visibility prebuilt app.
- **[Install Order Visibility Package](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_install_package.htm&release=264.0.0&type=5)**  
    To configure and use the Order Visibility app, first install the Order Visibility unmanaged package in your Salesforce org. The package contains two permission sets, a custom field, and two Apex classes.
- **[Export Order Visibility OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_export_omnistudio_components.htm&release=264.0.0&type=5)**  
    The Order Visibility prebuilt app is made up of various OmniStudio components. To use the Order Visibility app in your Salesforce org, first export the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.
- **[Import Order Visibility OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_import_omnistudio_components.htm&release=264.0.0&type=5)**  
    Import the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your target Salesforce org.
- **[Add the Order Visibility Flexcard to Service Console for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_add_flexcard.htm&release=264.0.0&type=5)**  
    To let customer service representatives quickly access to order information associated with a contact, add the OrderVisibilityOrderSearch flexcard to the Service Console for Manufacturing. You can also add the flexcard to a contact record page.
- **[Add Order Visibility Flexcard to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_experience_cloud.htm&release=264.0.0&type=5)**  
    Partner users can use the Order Visibility prebuilt app site to view order information for a contact from your Experience Cloud. Add the OrderVisibilityOrderSearch flexcard to your Experience Cloud site.
- **[Permissions for Order Visibility Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_permission_sets.htm&release=264.0.0&type=5)**  
    Assign the appropriate permission sets to give users access to the objects and components of the Order Visibility prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.
- **[Sharing Rules for Order Visibility Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_sharing_rules.htm&release=264.0.0&type=5)**  
    Give Experience Cloud users access to the appropriate records to use the Order Visibility prebuilt app using sharing rules. Create sharing rules to extend greater access to roles, territories, or public groups than that provided with your org-wide sharing settings.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)