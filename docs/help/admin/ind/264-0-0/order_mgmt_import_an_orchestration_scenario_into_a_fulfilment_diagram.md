---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f086c77c67f63edb1a4908a1d0fbf37aba7dc942a1aaa38643121c3f1407f7
title: Import an Orchestration Scenario into a Fulfillment Diagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_import_an_orchestration_scenario_into_a_fulfilment_diagram.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_import_an_orchestration_scenario_into_a_fulfilment_diagram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351ad4c69d46e73d47862c4e731aaf7546807f6372ccdc6ce15a34456890899a
description: If you or anyone else has created an orchestration scenario outside of the fulfillment designer, you can import its associated orchestration plan definition into a fulfillment diagram.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Import an Orchestration Scenario into a Fulfillment Diagram

If you or anyone else has created an orchestration scenario outside of the fulfillment designer, you can import its associated orchestration plan definition into a fulfillment diagram.

Importing an orchestration scenario into the diagram brings along the associated orchestration plan definition and its orchestration item definitions and dependencies. For more information, see [Orchestration Scenarios](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_scenarios_231380.htm&release=264.0.0&type=5 "Industries Order Management uses orchestration scenarios to determine when an orchestration plan definition should execute. Define an orchestration scenario by specifying a product entity and an order action such as Add, Modify, Disconnect, or NoChange.").

1. Open the fulfillment diagram that you want to import the orchestration scenario into (see [Open an Existing Fulfillment Diagram](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_open_an_existing_fulfilemnt_diagram.htm&release=264.0.0&type=5 "Open an existing diagram to continue your fulfillment design work or make changes.")).
2. In the Fulfilment Diagram page, click **Import**, and then select **Orchestration Scenarios**.![Import menu open with Orchestration Scenarios selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_menu_import_scenarios.png)
3. Follow the prompts to search for and select the orchestration plan definition that's associated with the orchestration scenario, and then click **Import**.

The orchestration scenario's associated orchestration plan definition is added to the diagram.