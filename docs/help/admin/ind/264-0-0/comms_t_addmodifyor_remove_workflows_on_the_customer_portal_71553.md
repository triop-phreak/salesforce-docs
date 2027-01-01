---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afa885ed139959dd9237ab97b14d311a71a6b52c3eebac214df7d987f8f9222a
title: Add, Modify, or Remove Workflows on the Customer Portal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_addmodifyor_remove_workflows_on_the_customer_portal_71553.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_workflows_on_the_customer_portal_71553.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c49403378efdb7e9971b5cb1bd8cb402fb3a91c11f3585f5170e5f043f0de7d6
description: On the customer portal, workflows available to logged in subscribers are listed on the right. Clicking one of these workflows launches the associated OmniScript. The workflows listed here and the OmniScript launched by each workflow are determined by custom metadata records in your org.
products:
  - Communications
release: "264"
---
# Add, Modify, or Remove Workflows on the Customer Portal (Managed Package)

On the customer portal, workflows available to logged in subscribers are listed on the right. Clicking one of these workflows launches the associated OmniScript. The workflows listed here and the OmniScript launched by each workflow are determined by custom metadata records in your org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To add, update, or remove workflows on the customer portal:

1. In **Quick Find**, enter Custom and click **Custom Metadata Types**.
2. Go to **VPL Console Action** and click **Manage Records**.
3. To add a new workflow on the customer portal, create a new record.
    1. Click **New**.
    2. Enter a suitable label and name that allows you to identify this record.
    3. In **Omniscript Display Name**, enter the text that you want displayed on the customer portal.
    4. In **Applicable Journey**, specify Prepaid if the action is valid for prepaid journeys.
    5. In **Action Category**, don't make any changes. This field is used to determine the category under which an action is displayed on the agent console. It isn't used on the customer portal.
    6. In **Display Order** enter a number to determine the sequence in which items should be displayed.
    7. In **Omniscript URL**, enter the URL for the OmniScript that you want to launch with this item. Ensure that the URL is constructed appropriately. For details about constructing this URL, see [Custom Metadata Types and Records Used in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_metadata_types_and_records_used_in_mobilesubscription_management_71062.htm&release=264.0.0&type=5 "In Multiplay Subscription Management, we use specific custom metadata types and records to do several different things. We use some of the custom metadata records to hold org-specific information such as profile IDs, the site URL, and so on. We use a different type of custom metadata to specify things like the actions listed in the Actions menu on the agent console and in the customer portal. We also use custom metadata to represent the product model so that it can be understood by the abstraction framework.").
    8. In **Action Context**, specify if the workflow should be launched from the account details page or the subscription details page on the customer portal. This field can contain only one value, either Account or Subscription. For workflows that must be listed on both pages on the customer portal, use two separate records, one for the account and another for the subscription.
    9. In **Applicable View**, enter Community to display this action on the customer portal.
    10. Click **Save**.
4. To modify an item:
    1. Go to the item that you want to change and click **Edit**.
    2. Update the fields as required.
        
        You can update various fields of the custom metadata type to modify the journeys a workflow is associated with, whether a workflow is listed on the account details page or the subscription details page of the customer portal, and which OmniScript is launched by clicking an action.
    3. Click **Save**.
5. To remove an item:
    1. Go to the item that you want to remove and click **Edit**.
    2. In **Applicable View**, remove **Community**. This prevents the action from being displayed on the customer portal while allowing it to still be available on the agent console.
    3. Click **Save**.
6. When you are done modifying the custom metadata that controls the list of actions in the **Actions** menus on the agent console, you can verify your changes. Log in to the agent console and start an interaction. The **Actions** menus in the account section and the subscription section show your changes.