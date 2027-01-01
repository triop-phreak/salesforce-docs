---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50ae71d88ce8e36bbcd76a0a5f2428478a4e7387b3533c75e5be450f7c0813ae
title: Edit Custom Preference Values for a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_edit_custom_preference_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_edit_custom_preference_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3016a75fddadaa3a3fb1d590850c07e56bb764804721c3ee9721e29430b4b394
description: Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit Custom Preference Values for a Site

Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To make edits on your production instance, edit the preference values in your staging instance and select Production as the instance type. To replicate the changes to your production instance, replicate from staging to production by using the Custom Preferences replication task.

To edit a custom preference, you need permission to create custom site preferences on the current site.

1. From your staging instance of Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **Site Custom Preferences**.
3. Select your custom preference group.
4. Select which instance type to replicate the changes to: Staging, Development, or Production.
5. Edit the attributes in the group.
6. Click **Apply** after you set values for your preferences.

To apply these values to other sites, see [Edit a Site Preference Across Sites](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_site_preference_across_sites.htm&release=264.0.0&type=5 "Set the value of a custom preference for multiple sites from one page. Edit the value for each site individually, or use a bulk edit to apply one value to several sites and instances.").

#### See Also

- [Edit a Site Preference Across Sites](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_site_preference_across_sites.htm&release=264.0.0&type=5 "Set the value of a custom preference for multiple sites from one page. Edit the value for each site individually, or use a bulk edit to apply one value to several sites and instances.")
- [Create an Attribute Group and Add Attributes to It](https://help.salesforce.com/s/articleView?id=cc.b2c_assign_attributes_to_attribute_group.htm&release=264.0.0&type=5 "To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.")