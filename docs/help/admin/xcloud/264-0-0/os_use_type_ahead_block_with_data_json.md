---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c15014b4f12c63b14aa1e561c88f8dfce9321d36996b8e102ae823f942ff267b
title: Use Type Ahead Block With Data JSON (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_type_ahead_block_with_data_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_data_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3e96bf066a9d23f92817f6cbca4cc3be58f913a4c5b32f420d6b02ff8d3fb9f
description: For the managed package runtime, a Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.
products:
  - Omnistudio
release: "264"
---
# Use Type Ahead Block With Data JSON (Managed Package)

For the managed package runtime, a Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, suppose you want to use an Integration Procedure that [eliminates duplicates in the list](https://help.salesforce.com/s/articleView?id=xcloud.os_create_list_action_remove_duplicates.htm&release=264.0.0&type=5 "For the managed package runtime, the next Integration Procedure uses the Advanced Merge feature to remove duplicates from a list.") the Type Ahead Block displays. You can't add an Integration Procedure to the Type Ahead Block directly as you can do with a Data Mapper. However, you can save the response from the Integration Procedure Action to a JSON node that the Type Ahead Block can reference.

1. Use the **Send/Response Transformations** properties of the action with the source list to save the list to a root level JSON node.
    
    For example, the Integration Procedure that eliminates duplicates outputs a list named contactMerge. In the Integration Procedure Action that calls it, set the **Response JSON Path** to contactMerge and the **Response JSON Node** to the node the Type Ahead Block references, such as NoDupList.
2. In the Type Ahead Block, check **Use Data JSON**.
3. In the **Data JSON Path**, enter the name of a root level JSON node returned by the response of the action with the source list.
    
    Continuing the example of the Integration Procedure that eliminates duplicates, set the **Data JSON Path** to NoDupList.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The Data JSON Path only accepts data at the root level of the JSON.
4. To return unfiltered results, select **Disable Data Filter** in the Type Ahead Block's properties.
    
    By default, user input is filtered using a `LIKE` match of the **Typeahead Key** field.
5. To make the Type Ahead Block behave like the Lookup element, select **Lookup Mode**.
    
    Instead of typing to return a set of values, users select from a set of values. However, users can enter text using an Input Method Editor (IME) in the lookup mode.