---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a82408a1a1c04199b6299b1e5e3c56b64358042e12048455928517090130a2
title: Configure Attribute Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_configure_attribute_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_attribute_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28ec977af267bf2d0d2c45f8412f5903e54875fe98012ad01dffd95e5bd51e5a
description: You can display attributes and attribute values that correspond to specific product configurations. Product compatibility rules support attribute configuration. Configuration evaluations are server-side and actions are client-side. Changing an attribute triggers attribute configurations.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Configure Attribute Rules

You can display attributes and attribute values that correspond to specific product configurations. Product compatibility rules support attribute configuration. Configuration evaluations are server-side and actions are client-side. Changing an attribute triggers attribute configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In Spring '22 and later releases, configuring attribute rules is available in LWC. For more information, see Configure Attribute Rules in LWC.

You must explicitly define all required behavior. After an action is applied, only another configuration can change it. For example, you can define a product configuration where changing the color attribute affects the memory attribute choices.

Each configuration requires two sections—the IF section and the THEN section, also known as the condition section and the action section.

- Use the IF section to create the conditions that trigger the configuration.
- Use the THEN section to define the actions.

The configuration in the following image defines that, If the Color attribute is Red, then the Memory Size attribute must exclude 16GB. If the Color attribute is Blue, then the Memory Size attribute must include 16GB.

![Example of an attribute rule for memory based on color. Figure is described in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributeconfiguration.jpg)

The configuration setup is similar to setting up rules, which include, from left to right:

- index number
- attribute
- operator
- value

In the example above, 0 is the index number, Color is the attribute, the equal sign (=) is the operator, and Red is the value.

To configure attribute rules:

1. On the Product record detail page, in the **Product Attributes** section, click **Configuration Setup**.
2. Click **New Configuration Rule**.
3. In the **Configuration Name** box, enter a name for the rule.
4. Click **New Condition**.
5. Select the attribute.
6. Select the operator.
7. Enter the value.
8. Repeat steps 4 through 7 to enter more conditions.
9. If the action should occur when any one of several conditions is met, in the **Formula Expression** box, enter the appropriate expression.
    
    A formula expression indicates if the rule action occurs when all conditions are met or when one condition is met. By default, rules use and. Using a formula expression, you can specify that a rule uses or, for example, `{index x} OR {index y}`.
10. From the **New Attribute** picklist, select the attribute.
11. Select the appropriate action.
    
    The following actions are available:
    
    - **Constrain** includes or excludes specific picklist choices. It is only applicable for attributes in picklists.
    - **Assign** assigns values to any type of attribute.
    - **Disable** disables any attribute.
    - **Require** indicates that an attribute is required.
    - **Hide** hides any attribute in the user interface. The attribute definition is in the JSON but is hidden from the user.
12. To add more actions, click **New Action** and repeat step 11.
13. When you are finished, click **Save Configuration Rules**.