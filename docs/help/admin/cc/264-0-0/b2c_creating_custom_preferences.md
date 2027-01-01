---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc46fc25e0531260512b4768158464c1190a046bd4961188cd69d018bdf3099d
title: Custom Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_custom_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_custom_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf421bbdf1835ac9053bd42dedfbb389e9cc9abb6d5487672094ffd2d0ed879
description: Create custom preferences for sites, and use them to make properties of the system modules configurable in Business Manager. Configurable custom preferences make it easy to adapt system functionality when your requirements change. The list of preferences and groups appears in the order that you configured them in the system object definition.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Custom Preferences for B2C Commerce

Create custom preferences for sites, and use them to make properties of the system modules configurable in Business Manager. Configurable custom preferences make it easy to adapt system functionality when your requirements change. The list of preferences and groups appears in the order that you configured them in the system object definition.

## What B2C Commerce Custom Preferences Do

Custom preferences can:

- Define a preference type
- Define a preference group
- Group preference types into preference groups
- Set the value of a preference for a particular site or across multiple sites
- Read the value of a preference from a custom app, such as a pipeline or B2C Commerce script

Create custom preferences for your sites in B2C Commerce to make your settings configurable. You define custom site preferences in the _SitePreferences_ system object. Alternatively, get and set custom preferences programmatically.

## Permissions for B2C Commerce Custom Preferences

You need write permission for System Object Types to configure site custom preferences in B2C Commerce. If you have read-only permission, you can view the settings, but you can't change them. This permission also applies to changes made through the B2C Commerce API.

- **[Create an Attribute Group and Add Attributes to It](https://help.salesforce.com/s/articleView?id=cc.b2c_assign_attributes_to_attribute_group.htm&release=264.0.0&type=5)**  
    To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.
- **[Edit Custom Preference Values for a Site](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_custom_preference_values.htm&release=264.0.0&type=5)**  
    Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.
- **[Edit a Site Preference Across Sites](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_site_preference_across_sites.htm&release=264.0.0&type=5)**  
    Set the value of a custom preference for multiple sites from one page. Edit the value for each site individually, or use a bulk edit to apply one value to several sites and instances.
- **[Add a Custom Preference Programmatically in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_introducing_a_custom_preference_through_the_business_manager.htm&release=264.0.0&type=5)**  
    Get and set custom preferences programmatically by using the Salesforce B2C Commerce APIs and via the Business Manager extension mechanism.