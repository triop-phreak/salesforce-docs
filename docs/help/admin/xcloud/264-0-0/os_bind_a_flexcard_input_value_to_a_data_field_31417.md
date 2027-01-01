---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b405eaf2aafcf3a4e3be4d63169e7a9e473bb457cc9ae5460f23a7d6288ec913
title: Update Data Field Based on Value Entered by User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_bind_a_flexcard_input_value_to_a_data_field_31417.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_bind_a_flexcard_input_value_to_a_data_field_31417.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b86ca9cedd80431693573d9df1ed3fe3edc3209b2e3185ff5c7bdcc84d461c1c
description: Ensure that your data is always up to date by binding an input element value to a data field in your Flexcard's data source. As a result, when a user updates the input value, Omnistudio updates the corresponding JSON code. You can use the new data like any other piece of data from a data source. For example, update the value of an attribute sent from a parent to a child Flexcard based on user input.
products:
  - Omnistudio
release: "264"
---
# Update Data Field Based on Value Entered by User

Ensure that your data is always up to date by binding an input element value to a data field in your Flexcard's data source. As a result, when a user updates the input value, Omnistudio updates the corresponding JSON code. You can use the new data like any other piece of data from a data source. For example, update the value of an attribute sent from a parent to a child Flexcard based on user input.

1. From the App Launcher, find and select **Flexcards**.
2. Expand a Flexcard and select a version.
3. If needed, deactivate the Flexcard for editing the Flexcard.
4. Drag an Input element from the elements panel to the canvas.
5. Open Properties, and click **Field Binding**.
6. To confirm the data JSON updates when the input value changes an existing data field, perform the following tasks:
7. Select an existing data field, or to create a field on the Flexcard’s data source, enter a unique name. Use only alphanumeric characters without spaces.
    
    When you create a data field, the default value is empty. After you bind the field to an existing field, the default value is the value in the data source.
8. Confirm the data JSON update:
    1. Click **Preview**.
    2. Enter data in the bound field on the canvas.
    3. In the Data JSON panel, find the updated data field and check the value. The panel shows new fields only after you enter data on the canvas.

- **[Example: Update Data Field Based on Value Entered by User](https://help.salesforce.com/s/articleView?id=xcloud.os_example_update_data_field_based_on_value_entered_by_user.htm&release=264.0.0&type=5)**  
    Bind two input elements to the same data field on a Flexcard's data source so that when a user updates one element's value, the other element's value updates to match. This example uses a SOQL query data source that returns Account names, and shows how a value entered in a Text Input element flows through to a Text Area Input element bound to the same field.