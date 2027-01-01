---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1526a8e95ccbbae337de97cad6900ec7a746f8f924deee3ccc098d4bc02117b0
title: Edit a Site Preference Across Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_edit_site_preference_across_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_edit_site_preference_across_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2d8a40e19c0f4f9a600288f5cf57e1769be1519692323035a942a99e69d28af
description: Set the value of a custom preference for multiple sites from one page. Edit the value for each site individually, or use a bulk edit to apply one value to several sites and instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit a Site Preference Across Sites

Set the value of a custom preference for multiple sites from one page. Edit the value for each site individually, or use a bulk edit to apply one value to several sites and instances.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To edit a site preference, you need write permissions.

Edit the preference for each site individually or in bulk. Then, if you want, apply the values to other sites.

1. From your staging instance of Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **Site Custom Preferences**.
3. Select your custom preference group.
4. Select which instance type to replicate the changes to: Staging, Development, or Production.
5. On the preference page, click the **Edit Across Sites** link in the preference row.
    
    On the Custom Site Preference Groups - Multisite View page, you can also click the **Edit Across Sites** link in the preference row.
6. To edit the preference for each site individually:
    1. Set a value for each site.
        
        To change the preference and instance type, use the menus beneath the page title.
    2. Click **Save**.
7. To edit the preference in bulk instead:
    1. Click **Bulk Edit**.
    2. On the Select Update Value window, set the new value.
        
        - For multi-select attributes, such as set-of attributes and enums with multi-select turned on, select one or more values in the grid of checkboxes.
        - For existing values on a password field, click **spy** to unmask the passwords and select the correct value.
    3. Click **Next**.
    4. In the matrix of sites and instances, select where to apply the value.
        
        If you don't have write permissions for a site, both the site and its instances are disabled.
    5. Click **Apply**.
    6. Click **Save**.
8. (Optional) To apply the values you set for a site to other sites:
    1. Click **Apply to Other Sites**, select one or more preferences, and click **Next**.
    2. Select one or more sites and their respective instance types, and click **Next**.
        
        If you can't select sites and instances on this page, you don't have permission to do so.
    3. Click **Apply**.

#### See Also

- [Edit Custom Preference Values for a Site](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_custom_preference_values.htm&release=264.0.0&type=5 "Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.")
- [Create an Attribute Group and Add Attributes to It](https://help.salesforce.com/s/articleView?id=cc.b2c_assign_attributes_to_attribute_group.htm&release=264.0.0&type=5 "To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.")