---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 475f780719868e4b20e524e5df91a6895b287516511d888b60898fd895ddef19
title: Replacing Actions on an LWC Customer Story Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_replacing_actions_on_an_lwc_customer_story_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_replacing_actions_on_an_lwc_customer_story_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507ac0e24ccd9b0a170ec0327506b793d1caa1ead4f45c195df888b88af38d0a
description: For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, the LWC Customer Story Card supports replacing the preconfigured list of actions with a custom list of actions. Each action creates a new record for a standard or custom sObject.
products:
  - Omnistudio
release: "264"
---
# Replacing Actions on an LWC Customer Story Card (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, the LWC Customer Story Card supports replacing the preconfigured list of actions with a custom list of actions. Each action creates a new record for a standard or custom sObject.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customer_story_default_action_links.png)

In the **Layout Session Variables** section of the LWC enabled **story-slds** card, the **actions** session stores the preconfigured list of new record actions as a comma-separated list of objecType:label pairs:

Case:Case,Task:Task,Order:Order,Note:Note,Campaign:Campaign,Event:Event,Opportunity:Opportunity

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customer_story_actions_session_variables.png)

The preconfigured list displays by default and when the data source of the story card return no records.

To override the list of preconfigured actions on a Customer Story card:

1. In your org, go to Setup > Custom Code > Custom Settings.
2. Click the **Story Object Configuration** link.
3. Click the **Manage** button, and then click **Edit** link next to the object of the action to enable.
4. Check the **Enable New Action** checkbox.
5. In the **New Action Name** field, enter the visible name of the new action. For example, after enabling the **Account\_Opportunity** action, enter Opportunity as the action name. If the action is enabled but this field is empty, the text from the **Story Object Name** field displays. See [Customer Story Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customer_story_configuration.htm&release=264.0.0&type=5 "For the managed package runtime, the following tables describe the settings you can configure for customer story objects.").
6. To view the new list of actions, visit the Lightning or Community page where the Customer Story is published, and click the **New** button. For example, enabling the **Account\_Opportunity** and **Account\_Case** actions displays only these two actions.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customer_story_default_action_links_new.png)
    
    If there are no records for any one of the enabled new actions, the Customer Story card displays the preconfigured list of actions defined in the **actions** session of the LWC enabled **story-slds** card.