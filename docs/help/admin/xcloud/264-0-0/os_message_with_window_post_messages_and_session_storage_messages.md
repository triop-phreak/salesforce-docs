---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4b2dec9a0a704cf6b84799defaa0ce9058bd78c678b2c4431cd98eaf80a91bc
title: Message with Window Post Messages and Session Storage Messages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_message_with_window_post_messages_and_session_storage_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_message_with_window_post_messages_and_session_storage_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c7d52e35de870423fe4b7f22628a1ff2e2068f65739feeff6f8e455ff199659
description: For the managed package runtime, communicate between Omniscript, windows, and components with window post messages and session storage messages.
products:
  - Omnistudio
release: "264"
---
# Message with Window Post Messages and Session Storage Messages (Managed Package)

For the managed package runtime, communicate between Omniscript, windows, and components with window post messages and session storage messages.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Pass element information and data JSON from Omniscript elements containing the window post message, session storage message, and LWC Pub/Sub message. For information on using the pub/sub message in Omniscript, see [Communicate from Omniscript to a Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_communicate_with_omniscript_from_a_lightning_web_component.htm&release=264.0.0&type=5 "For the managed package runtime, send data from Omniscript actions and steps to other Lightning web components using the Publish and Subscribe property.").

Beginning with Vlocity CME Spring '20, Step elements support the use of window post messages, session storage messages, and messages. However, the properties don’t appear in the properties section of the element.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Beginning with Vlocity Insurance and Health Spring '20, the wpm, ssm, and message properties appear in the Step element's default properties.

1. To add window post messages or session storage messages:
    1. In the element, check the **Window Post Message** checkbox or the **Session Storage Message** checkbox. Once enabled, the default messaging sends the name of the element and the type of the element.
        
        Default Messaging:
        
        ```
        {
          Type: <element_type>,
          OmniEleName: <element_name>
        }
        ```
    2. (Optional) In the **Messages** property, add additional messaging to the node by entering a Key/Value pair. The **Value** field accepts merge syntax. For information on merge fields, see [Access Omniscript Data JSON with Merge Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields.htm&release=264.0.0&type=5 "For the managed package runtime, enable Omniscript elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is \"FirstName\": \"John\", then the merge field %FirstName% returns John.").
    3. (Optional) Beginning with Vlocity Insurance and Health and Vlocity CME Summer '20, pass a value in the c\_\_messagingKey URL parameter to change the node that stores the messaging payload for window.postMessage and session storage message.
2. To add messages to a Step:
    1. In the Step's properties, click **Edit Properties as JSON**.
    2. Paste in the following JSON before the closing curly bracket:
        
        ```
        "wpm": false,
        "ssm": false,
        "message": {}
        ```
    3. Enable WPM or SSM by setting the value equal to true.
        
        ```
        "wpm": true
        ```
    4. Add additional key/value pairs inside the message object.
        
        ```
        "message": {"Account":%AccountId%, "Status": %AccountStatus%}
        ```

What’s next: Preview the Omniscript and test the messaging behavior by inspecting the corresponding element in your browser’s console or developer tools.