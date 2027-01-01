---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3529c7fc1c9dec3c1c97cfe702908519d6f9c644c63792952453b8d80d01ce4
title: Creating an Orchestration Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_an_orchestration_scenario_235247.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_an_orchestration_scenario_235247.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e82c924f3c954a207b084647eb700f5e9c7c5ec6e393522d397680156717108
description: When you create an orchestration scenario, you associate the previously created commercial offer or technical product with the orchestration plan using rules that are applied at runtime. For example, execute this orchestration plan if the product = X and the action on the product is Add.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating an Orchestration Scenario

When you create an orchestration scenario, you associate the previously created commercial offer or technical product with the orchestration plan using rules that are applied at runtime. For example, execute this orchestration plan if the product = X and the action on the product is Add.

To create an orchestration scenario, follow these steps:

1. In the **Orchestration Plan Definitions** tab, click the name of the orchestration plan definition you have previously created.
2. In the **Orchestration Scenarios** section, click the **New Orchestration Scenario** tab.
3. Enter the following values:
    
    **Name**: Enter a title for the scenario, for example, Smartphone Scenario
    
    **Product**: Enter the name of the product you have previously created, for example, Smartphone Product
    
    **Action**: Add
    
    In Order Management Plus, you can also use the Suspend and Resume actions to suspend a customer's service, for example, for non-payment, then restore the service once the customer's account is paid.
    
    ![The Orchestration Scenario Edit window, with Suspend and Resume highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_suspendresume.png)
4. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note Condition data that you add in the **Condition Data** field is case-sensitive.
    
    Click **Save**.

- **[Use an Attribute or Field in the Scenario Condition in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_an_attribute_or_field_in_the_scenario_condition_in_ordermanagement_235279.htm&release=264.0.0&type=5)**  
    In Order Management Plus, you can use complex expressions for initiating an orchestration plan through an orchestration scenario by using a field or attribute.