---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a5347ed2756e30f60a80f7023160bd62335411b5f4e95ca176383385607d46
title: Example of Using Actions in Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_use_api_actions_in_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_use_api_actions_in_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e04a8de78d4da50ca043c0d6b6c4bfc1e40d3cf774e565117d75cce1de2fa7d
description: Consider a situation where you want to connect Salesforce to a credit service that has an API that’s managed in MuleSoft Anypoint Platform. The credit service retrieves the customer’s credit score, determines whether the customer qualifies for the credit service, and provides the payment terms. You want to extend the credit service to a Salesforce account so that you can view the payment terms in Salesforce.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Example of Using Actions in Flow

Consider a situation where you want to connect Salesforce to a credit service that has an API that’s managed in MuleSoft Anypoint Platform. The credit service retrieves the customer’s credit score, determines whether the customer qualifies for the credit service, and provides the payment terms. You want to extend the credit service to a Salesforce account so that you can view the payment terms in Salesforce.

You can bring the credit service API into API Catalog, activate operations as actions, and then use the actions in a Salesforce flow.

Here are more detailed steps for the example.

After you sync the credit service API to API Catalog in Salesforce:

- Find and select the credit service API‌ ‌in API Catalog in Salesforce.
- Select the operations that you want to make available in Salesforce as invocable actions, and create connections for them.
    
    The create connection process automatically generates the credentials for invoking the API actions from within Salesforce automations.
- Assign user permissions to the permission set created for the API’s connection.

After you activate the invocable actions from API Catalog:

- Create a flow by using the new credit service API category in Flow Builder.
    
    After the flow runs, the output contains the credit decision and, if applicable, payment terms.

#### See Also

- [End-to-end Example with Flow](https://help.salesforce.com/s/articleView?id=platform.enhanced_external_services_example_create_flow_end_to_end.htm&language=en_US)