---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16e2a5e2c1fefeae11c78943f20799d05e996883c73fe107ef5b0fd520318ce9
title: Create and Wire Apex Classes into the Template Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_and_wire_apex_classes_into_the_template_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_and_wire_apex_classes_into_the_template_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8e0bc1020e16748156dd389031395710687b35f149d1868f47791297c7af75
description: Salesforce ships the emergency management automation with draft template flows. The Apex that performs the Field Service backed availability, roster, and ranking work isn't delivered to your org. Author three Apex classes, add them to the template flows as Apex actions, and then clone and activate the flows. The Apex that performs the Field Service backed availability and ranking work isn't delivered to your org.
products:
  - Energy and Utilities
release: "264"
---
# Create and Wire Apex Classes into the Template Flows

Salesforce ships the emergency management automation with draft template flows. The Apex that performs the Field Service backed availability, roster, and ranking work isn't delivered to your org. Author three Apex classes, add them to the template flows as Apex actions, and then clone and activate the flows. The Apex that performs the Field Service backed availability and ranking work isn't delivered to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

- **[Write the Apex Services for Template Flows](https://help.salesforce.com/s/articleView?id=ind.energy_write_the_apex_services.htm&release=264.0.0&type=5)**  
    Support the emergency callout template flows by writing three Apex classes. Each class implements an @InvocableMethod that a flow action binds to by class name, method label, and variable labels, so keep those elements exactly as documented.
- **[Add the Apex Actions to the Template Flows](https://help.salesforce.com/s/articleView?id=ind.energy_add_the_apex_actions_to_the_template_flows.htm&release=264.0.0&type=5)**  
    Integrate your new Apex classes into the emergency callout process by wiring them into the template flows as Apex actions. You need to assign these Apex classes to the dispatcher profile.
- **[Clone and Activate the Template Flows](https://help.salesforce.com/s/articleView?id=ind.energy_clone_and_activate_the_template_flows.htm&release=264.0.0&type=5)**  
    Make the emergency callout flows available to dispatchers by cloning and activating the provided templates.
- **[Configure the Record Page Components](https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_record_page_components.htm&release=264.0.0&type=5)**  
    Wire the activated flows to the Resource Call Out record page so that the UI triggers the correct flow.