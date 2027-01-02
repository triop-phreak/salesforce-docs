---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f82a3441bf096d963c0eb25b9dd23dfd7482f87f4c84d6a36aaa11e57e8d671b
title: Data Extensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap_tech_articles_de.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_de.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c1f9da1a3ea76c8d37611e358f29e83be4ba1f7e8fc8a146a25c1fe201a40f6
products:
  - Marketing Cloud Engagement
---
# Data Extensions

You can use SOAP API to manage most aspects of a data extension. For example, you can create data extensions, add columns to or remove columns from them, and insert or update the data they contain. These technical articles contain information and examples that describe how to use SOAP API to manage data extensions.

- [Add Data to a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_data_to_data_extension_object.md)
- [Add Column to a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_new_column_to_an_existing_data_extension.md)
- [Change the Retention Period for a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/changing_the_retention_period_for_a_data_extension.md)
- [Clear Data from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clearing_data_from_a_data_extension.md)
- [Create a Data Extension Using an Existing Template](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_data_extension_using_an_existing_template.md)
- [Create a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_data_extension_using_web_service_api.md)
- [Create a Row in a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_row_in_a_data_extension_using_the_web_service_api.md)
- [Create a Sendable Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_sendable_data_extension.md)
- [Delete a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_data_extension_object.md)
- [Delete a Row from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_row_from_a_data_extension_via_the_web_service_api.md)
- [Manage Data in Data Extensions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/managing_data_in_data_extensions.md)
- [Retrieve Data Extension Object Using Customer Key](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_dataextension_object.md)
- [Retrieve Data from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_data_from_a_data_extension.md)
- [Update a Data Extension with a Null Field Value](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_a_data_extension_object_with_a_null_field_value.md)
- [Update Column Properties for a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_column_properties_for_an_existing_data_extension.md)

You can use these operations to work with standard data extensions and shared data extensions. When you use SOAP API with shared data extensions, authenticate your request against the parent Enterprise account, and include a `Client.ID` value that equals the ID of the parent account, also known as the Enterprise ID or EID. See [Use ClientID in Your Code](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/using_clientid_in_your_soap_api_code.md).
