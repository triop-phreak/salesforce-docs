---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47985d30f76004af83baa22860719bdaf468f8163b2f6206a74b39180b194c6b
title: Modify a List of Fields Displayed for Plan Items in the Orchestration Plan View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_modifying_a_list_of_fields_displayed_for_plan_items_in_the_orchestration_planview_237515.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_modifying_a_list_of_fields_displayed_for_plan_items_in_the_orchestration_planview_237515.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cd4ee6d6e9950ec38a1d7648a4d89e0442719ce26da062186bba870ff13eaa
description: After layouts are installed, you can customize JSON in the xom-opv-attribute-confi layout.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Modify a List of Fields Displayed for Plan Items in the Orchestration Plan View

After layouts are installed, you can customize JSON in the xom-opv-attribute-confi layout.

By default, metadata fields are not displayed for plan items in the Orchestration Plan view. To display the fields, you must manually install the corresponding layouts as described in [Using Vlocity Cards to Display Metadata for Plan Items in the Orchestration Plan ViewUsing Vlocity Cards to Display Metadata for Plan Items in the Orchestration Plan View](https://help.salesforce.com/s/articleView?id=ind.comms_t_using_vlocity_cards_to_display_metadata_for_plan_items_in_the_orchestrationplan_view_237380.htm&release=264.0.0&type=5 "Industries Order Management provides a set of Vlocity Cards-based layouts to display fields with metadata for each Orchestration item in the Orchestration Plan View page. The metadata that you can display may differ for each item type.").

After the layouts are installed, you can customize JSON in the **xom-opv-attribute-config** layout to include fields you wish to display.

To customize the layout:

1. In the top menu, click the **Vlocity Cards** tab. If the tab is not displayed, click the plus icon and click the **Vlocity Cards** link in the **All Tabs** page.
2. In the **Layouts & Cards** page, click the **xom-opv-attribute-config** link to open the layout.
3. Switch the **Activate** toggle to deactivate the template.
4. Edit the JSON code to add or remove fields.
5. Once done, activate the template using the **Active** toggle.

After making changes to the JSON code, you must navigate to the Plan View page and clear your browser's local storage cache to view the changes.