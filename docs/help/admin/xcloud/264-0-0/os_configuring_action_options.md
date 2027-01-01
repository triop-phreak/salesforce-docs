---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 511df43f3fe99d3ac65a8f01833ec204f9dafe53ce839d197d404355aea1e493
title: Configuring Action Options (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configuring_action_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_action_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8291ca1b5e1b0bb92fe9e40ffe2688ef60d78d08a850821e5eda640319d37aa3
description: For the managed package runtime, configure additional options for Vlocity Actions, Omniscript Actions, and Custom Actions on a card state by enabling the Action Options feature.
products:
  - Omnistudio
release: "264"
---
# Configuring Action Options (Managed Package)

For the managed package runtime, configure additional options for Vlocity Actions, Omniscript Actions, and Custom Actions on a card state by enabling the **Action Options** feature.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/action_options.png)

Options available for all actions:

- **Custom Parameters**: Enter additional parameters to send them with the request.
- **Conditions**: Enter conditions to hide actions from specific users. For example, to display an action only to an account named Acme, select the \['Name'\] field and set it equal to Acme. See [Displaying Conditional Actions on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_displaying_conditional_actions_on_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, you can use conditions to show or hide actions on a card based on the card data. For example, you can have a card display one set of actions for a Policy card when the Status is New, and a different set when the Status is not New. To do this, clone a state on the card, modify the actions, and use conditions to determine when to display each state.").
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/action_options_conditions.png)

Options available only for Custom Actions:

- **Invoke Class Name**: Enter an Apex class name to invoke through the action. For example, EmailManager.
- **Invoke Method Name**: Enter a method within the Apex class to invoke through the action. For example, sendMail.
- **Input Map**: Enter key-value pairs to send as a Map object to the invoked Apex class. For more information, see [Maps](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections_maps.htm).
- **Options Map**: Enter key-value pairs to send as an Options Map to the invoked Apex class.