---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc4c4349569c649842d506bfc9851a55defe058dafa2568546065943a396166e
title: Override a Standard Action with an Aura Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-lex-s1-action-overrides-create.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e0fe06fff4a6cda5de57fa31be6c84b18ee7d925213b362e8df5de627a3a620
products:
  - Salesforce Platform
---

# Override a Standard Action with an Aura Component

You can override a standard action with an Aura component in both Lightning Experience and mobile.

You need at least one Aura component in your org that implements the `lightning:actionOverride` interface. You can use a custom component of your own, or a component from a managed package.

Go to the object management settings for the object with the action you plan to override.

1.  Select **Buttons, Links, and Actions**.

2.  Select **Edit** for the action you want to override.

3.  Select **Lightning component** for the area you want to set the override.

4.  From the drop-down menu, select the name of the Lightning component to use as the action override.

5.  Select **Save**.

**note:** Users won’t see changes to action overrides until they reload Lightning Experience or the Salesforce mobile app.

**See Also**

- [_Salesforce Help_: Find Object Management Settings](https://help.salesforce.com/HTViewHelpDoc?id=extend_click_find_objectmgmt_parent.htm)
- [_Salesforce Help_: Override Standard Buttons and Tab Home Pages](https://help.salesforce.com/HTViewHelpDoc?id=links_customize_override.htm)
