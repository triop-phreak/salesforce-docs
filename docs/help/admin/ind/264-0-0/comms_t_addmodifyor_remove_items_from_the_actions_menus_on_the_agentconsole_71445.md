---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aea5d7025e26ffc0c4fd17fb1ece18889dc2443b90e2ff346202de30d38fc39
title: Add, Modify, or Remove Items from the Actions Menus on the Agent Console (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_addmodifyor_remove_items_from_the_actions_menus_on_the_agentconsole_71445.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_items_from_the_actions_menus_on_the_agentconsole_71445.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb9d92d9238be202c7c8359d833f4622bb819d7839c5495afbffa6be3ec3ef9c
description: On the agent console, you can see an Actions menu in the customer's account section and another Actions menu in the subscriptions section. Launching a workflow from the account section allows you to select the subscription that you want to act on, while launching a workflow from the subscription section enables you to act on the relevant subscription directly.
products:
  - Communications
release: "264"
---
# Add, Modify, or Remove Items from the Actions Menus on the Agent Console (Managed Package)

On the agent console, you can see an **Actions** menu in the customer's account section and another **Actions** menu in the subscriptions section. Launching a workflow from the account section allows you to select the subscription that you want to act on, while launching a workflow from the subscription section enables you to act on the relevant subscription directly.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The **Actions** menu in the account section doesn't have to match the **Actions** menu in the subscription section. The actions listed in each menu are determined by custom metadata records in your org. While it might be simplest to have similar or identical categories and items in both menus, you can vary the categorization, sequence, and number of items in these lists.

The items in the **Actions** menus are used to launch OmniScripts. There is no difference in the OmniScript that is launched from each section. For example, if you want an action in the account section to launch the Manage Features OmniScript, it launches the same OmniScript as a similar item in the subscription section. The only difference is that in one scenario the account ID is passed as the context ID, while in the other scenario the subscription ID is passed as the context ID.

To add, update, or remove items from the **Actions** menus on the agent console:

1. In **Quick Find**, enter Custom and click **Custom Metadata Types**.
2. Go to **VPL Console Action** and click **Manage Records**.
3. To add a new item in the **Actions** menu, create a new record.
    1. Click **New**.
    2. Enter a suitable label and name that allows you to identify this record.
    3. In **Omniscript Display Name**, enter the text that you want displayed on the agent console.
    4. In **Applicable Journey**, specify Prepaid if the action is valid for prepaid journeys.
    5. In **Action Category**, enter the subheading under which an action should be displayed on the agent console. The values used by default are **Service**, **Plan**, **SIM**, and **Number**. If you want to create a new category, just enter the relevant category title. If that category doesn't already exist, a new category is created.
    6. In **Display Order**, enter a number to determine the sequence in which items should be displayed.
    7. In **Omniscript URL**, enter the URL for the OmniScript that you want to launch with this item. Ensure that the URL is constructed appropriately. For details about constructing this URL, see [Custom Metadata Types and Records Used in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_metadata_types_and_records_used_in_mobilesubscription_management_71062.htm&release=264.0.0&type=5 "In Multiplay Subscription Management, we use specific custom metadata types and records to do several different things. We use some of the custom metadata records to hold org-specific information such as profile IDs, the site URL, and so on. We use a different type of custom metadata to specify things like the actions listed in the Actions menu on the agent console and in the customer portal. We also use custom metadata to represent the product model so that it can be understood by the abstraction framework.").
    8. In **Action Context**, specify if the action should be displayed in the **Actions** menu of the subscription card or in the **Actions** menu of the account. This field can contain only one value, either Account or Subscription. For actions that must be listed in both **Actions** menus, use two separate records, one for the account and another for the subscription.
    9. In **Applicable View**, enter Console to display this action on the agent console. If you want to display this action as a workflow on the customer portal as well, enter Community. You can enter both values, separated by a comma.
    10. Click **Save**.
4. To modify an item:
    1. Go to the item that you want to change and click **Edit**.
        
        Records with **\_subscription** appended to the name are used in the subscription section of the agent console. Records without **\_subscription** are used in the account section of the agent console.
    2. Update the fields as required.
        
        You can update various fields of the custom metadata type to modify the journeys an action is associated with, the placement of an action in the appropriate category and sequence, whether an action is listed in the account section or subscription section on the agent console, and which OmniScript is launched by clicking an action.
    3. Click **Save**.
5. To remove an item:
    1. Go to the item that you want to remove and click **Edit**.
    2. In **Action Context**, remove the current value and leave the field blank. If no value is specified here, the action isn't displayed.
    3. Click **Save**.
6. When you are done modifying the custom metadata that controls the list of actions in the **Actions** menus on the agent console, you can verify your changes. Log in to the agent console and start an interaction. The **Actions** menus in the account section and the subscription section show your changes.