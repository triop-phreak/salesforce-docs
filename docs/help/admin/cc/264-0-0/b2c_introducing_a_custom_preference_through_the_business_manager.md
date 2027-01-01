---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68650b36f346de8e02f2995526fd323f6060e77ed6ce2403bc2baa41f813ee5
title: Add a Custom Preference Programmatically in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_introducing_a_custom_preference_through_the_business_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_introducing_a_custom_preference_through_the_business_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 056b603e0eaf5e9e04e1df50b70887b9c016706f163c5dfe78e04ebe978b9b87
description: Get and set custom preferences programmatically by using the Salesforce B2C Commerce APIs and via the Business Manager extension mechanism.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add a Custom Preference Programmatically in B2C Commerce

Get and set custom preferences programmatically by using the Salesforce B2C Commerce APIs and via the Business Manager extension mechanism.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To configure a custom preference:

1. Define the preference group and definition in the Business Manager user interface.
2. Access the preference values in your custom app by calling `dw.system.Site.getCurrent().getPreferences()`, which returns a `SitePreferences` object. Read custom preference values from its `getCustom()` method.
3. Extend the `bm_extensions.xml` file in the cartridge directory of the custom cartridge to define a preference editor for the preferences.

## Setting Preference Values

B2C Commerce Business Manager extensions reside in a cartridge. The cartridge has a pipeline, and the pipeline has two subpipelines, one for site actions and one for admin actions. The pipelines each have one script node. The script node uses the XML file `bm_extensions.xml` to create the extensions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can create a controller to replace the default pipeline in the cartridge, but doing so is unnecessary because you still use the XML file. Business Manager extensions, like jobs, use pipelines.

Use the Business Manager extension mechanism to set the values of the defined preferences for a particular site. Use the `CustomPreferences` pipeline with the `View` start node. To configure the pipeline, pass these parameters:

- `PrefGroupName`: (mandatory) ID of the preference group whose values you configure through this preference editor.
- `instType`: (optional) initial instance type selected when this preference editor starts.

## Example

This B2C Commerce `bm_extensions.xml` snippet deploys a preference editor for the preference group with the `ID CreditCardPreferences` into Business Manager: **Merchant Tools** | **Site Preferences** | **Site Custom Preferences** | **group name** .

```

<menuaction id="credit_card_prefs" menupath="site-prefs" position="500" site="true">
	<name xml:lang="x-default">Credit Card Preferences</name>
	<short_description xml:lang="x-default">
		Credit Card preferences
	</short_description>
	<description xml:lang="x-default">
		Configure the Credit Card preferences
	</description>
	<parameters>
		<parameter name="PrefGroupName" value="CreditCardPreferences"/>
	</parameters>
	<icon>icons/pref_ico.gif</icon>
	<exec pipeline="CustomPreferences" node="View"/>
</menuaction>
```

#### See Also

- [Create an Attribute Group and Add Attributes to It](https://help.salesforce.com/s/articleView?id=cc.b2c_assign_attributes_to_attribute_group.htm&release=264.0.0&type=5 "To define a custom site preference, create an attribute group and an attribute on the SitePreferences system object, and then assign the attribute to the group.")
- [Edit Custom Preference Values for a Site](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_custom_preference_values.htm&release=264.0.0&type=5 "Edit custom preferences in a preference group for a site and instance type. You can also apply those values to other sites.")