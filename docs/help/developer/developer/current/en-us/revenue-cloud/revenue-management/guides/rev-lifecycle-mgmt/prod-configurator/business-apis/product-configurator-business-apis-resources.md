---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a573ee5ae149841480dd09b19433ae9f3b14cbc07143729777aa4575e938c4a
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/product-configurator-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-configurator-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a723f461f1781039ef7b2218037fc369c679c4f3172406d61a4c2209bb4243d
products:
  - Revenue Cloud
---

# Resources

Learn more about the available Product Configurator Business API resources.

- **[Configuration (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-configurator-configure.md)**


    Retrieve and update a product’s configuration from a configurator. Execute configuration rules and notify users of any violations for changes to product bundle, attributes, or product quantity within a bundle. Additionally, get pricing details for the configured bundle.

- **[Saved Configuration (GET, POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-save-product-configurations.md)**


    Save and reuse a record's configurations, and get a list of the saved configurations for a record.

- **[Saved Configuration (DELETE, PUT)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-saved-configuration.md)**


    Update or delete a record's saved configuration by using the configuration ID.

- **[Configuration Get Instance (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-configurator-instance.md)**


    Fetch the JSON representation of a product configuration. Use the response to display the details of the product configuration instance on the Salesforce user interface, or save the product configuration instance to an external system.

- **[Configuration Load Instance (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-load-configurator-instance.md)**


    Create a session for the product configuration instance using the transaction ID. Get the session ID that includes the results of actions, such as configuration rules, qualification rules, and pricing management.

- **[Configuration Save Instance (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-save-configuration-instance.md)**


    Save a configuration instance after a successful product configuration.

- **[Configuration Set Instance (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-set-configurator-instance.md)**


    Set a product configuration instance. This API is used in scenarios where the configuration instance is available in a different database than Salesforce and the product catalog management data is in Salesforce.

- **[Configurator Add Nodes (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-add-nodes.md)**


    Add a node to the context through the runtime system without using the Salesforce user interface.

- **[Configurator Delete Nodes (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-delete-nodes.md)**


    Delete nodes from a product configuration.

- **[Configurator Update Nodes (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-update-nodes.md)**


    Update nodes in a product configuration.

- **[Product Set Quantity (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-set-product-quantity.md)**


    Set the quantity of a product through the runtime system.

- **[Config Rules (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-config-rules.md)**


    Run rules for a specific quote or order based on a context ID or transaction ID.
