---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82c223674ddf6e6dfe1b180f6c96f68877fa72d032c2da9025614b70a33afbdf
title: Create an Attribute Group and Add Attributes to It
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_attributes_to_attribute_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_attributes_to_attribute_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60858e57411b0a08279d1e7cbb225d0df88f4113fa7ea30a2a3d5bc9b40dc116
description: To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create an Attribute Group and Add Attributes to It

To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Attribute groups organize your custom site preferences. Preferences and groups appear in the order that you configure them in the system object definition.

Stage 1: Create an Attribute Group

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Site Development** | **System Object Types**.
3. Select **SitePreferences**.
4. On the **Attribute Grouping** tab, under **New Attribute Group**, enter an ID and name for your group, and then click **Add**.
5. To add a language, select a language and click **Apply**.

Stage 2: Define an Attribute

1. In the **Attribute Definitions** tab, click **New** and define the attribute’s basic information.
2. Click **Apply**.
    
    The customizable fields appear. These fields vary based on the value type that you selected.
3. Set values for the customizable fields. These fields can include **Mandatory**, **Externally Managed**, **Default Value**, and so on.
4. Click **Apply**.
5. If your attribute is an enum type, create an attribute value range definition. Enter a value and a display value, and then click **Apply** after each value.
6. Click **<<Back**.

Stage 3: Assign the Attribute to the Group

1. In the **Attribute Grouping** tab, click **Edit** for your group.
2. Click **...**, select your attribute, and click **Select**.

#### See Also

- [Edit Custom Preference Values for a Site](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_custom_preference_values.htm&release=264.0.0&type=5 "Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.")
- [Add a Custom Preference Programmatically in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_introducing_a_custom_preference_through_the_business_manager.htm&release=264.0.0&type=5 "Get and set custom preferences programmatically by using the Salesforce B2C Commerce APIs and via the Business Manager extension mechanism.")