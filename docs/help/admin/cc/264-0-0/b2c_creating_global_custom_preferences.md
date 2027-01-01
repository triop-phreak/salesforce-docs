---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eb0fc6a8a8bb1e81fef091d8131d92bc9266d78a7aa55e592024655f99feda8
title: Create Global Custom Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_global_custom_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_global_custom_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e21a9a4d803bf693c0b9e884f9d818e281a9e56f64df7b3460949dcaf950620d
description: Create, view, and edit global custom preferences. Start by creating custom preference attributes and then add them to an attribute grouping.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Global Custom Preferences for B2C Commerce

Create, view, and edit global custom preferences. Start by creating custom preference attributes and then add them to an attribute grouping.

You need write permission to configure global custom preferences. If you have `read-only` permission, you can view the settings, but you can't change them.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

You define global custom preferences in the `OrganizationPreferences` system object. Because these objects are custom preference types, you can add attributes and values.

Developers use custom preferences to make properties and features configurable in Business Manager. A configurable feature makes it easy to adapt functionality to changing requirements.

Use custom preferences to:

- Define a preference type
- Define a preference group
- Group preference types into preference groups
- Set the value of a preference for an organization
- Read the value of a preference from a custom app (for example, a pipeline or B2C Commerce script)

The list of preferences and groups appears in the order in which you configured them in the system object definition.

You can also get and set custom preferences programmatically.

Stage 1: Define the Attributes

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Site Development** | **System Object Types** and select **OrganizationPreferences**.
3. In the Attribute Definitions tab, click **New**.
4. Fill out the general information and click **Apply**.
5. Select **Mandatory** to require a value for the field.
6. Select **Externally Managed** if the field is populated externally.
7. If your attribute is an enum of strings, use the **Select Multiple** option so that users can select multiple choices. These choices appear as a list of elements.
    
    Available options vary based on the value types that you select throughout the process.
8. Click **Apply**.
9. Provide the attribute values and display values. Click **Apply** after you add each one.

Stage 2: Assign the Attributes to a Group

1. Go to **Site Development** | **System Object Types** and select **OrganizationPreferences**.
2. In the **Attribute Grouping** tab, enter an ID and name that correspond to the preference that you created.
3. Click **Add**.
4. In your group’s row, click **Edit**.
5. Click **...**, and select your attribute.
6. Click **Select**.

Stage 3: Set the Values

1. Go to **Global Preferences** | **Global Custom Preferences**.
2. Click **Edit** next to the preference group.
3. Select an instance type.
4. Select the preference value.
5. Click **Apply**.

#### See Also

- [Custom Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_custom_preferences.htm&release=264.0.0&type=5 "Create custom preferences for sites, and use them to make properties of the system modules configurable in Business Manager. Configurable custom preferences make it easy to adapt system functionality when your requirements change. The list of preferences and groups appears in the order that you configured them in the system object definition.")
- [Add a Custom Preference Programmatically in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_introducing_a_custom_preference_through_the_business_manager.htm&release=264.0.0&type=5 "Get and set custom preferences programmatically by using the Salesforce B2C Commerce APIs and via the Business Manager extension mechanism.")