---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6342a78dc820d63dddab0f7958ca60f58ea67ed05a2132f6287ec5aa4fa0f2c8
title: "Example: Update Data Field Based on Value Entered by User"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_example_update_data_field_based_on_value_entered_by_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_example_update_data_field_based_on_value_entered_by_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7d3fd3a398bdec230537992e376eb20d3dfd954ff51383868872fc26345204
description: Bind two input elements to the same data field on a Flexcard's data source so that when a user updates one element's value, the other element's value updates to match. This example uses a SOQL query data source that returns Account names, and shows how a value entered in a Text Input element flows through to a Text Area Input element bound to the same field.
products:
  - Omnistudio
release: "264"
---
# Example: Update Data Field Based on Value Entered by User

Bind two input elements to the same data field on a Flexcard's data source so that when a user updates one element's value, the other element's value updates to match. This example uses a SOQL query data source that returns Account names, and shows how a value entered in a Text Input element flows through to a Text Area Input element bound to the same field.

This example assumes that you configured the Flexcard's data source with this SOQL query:

```
SELECT Name from Account
```

1. Configure the data source.
    1. Set **Data Source Type** to **SOQL Query**.
    2. In the query text area, enter `SELECT Name from Account`.
2. Under **Repeat Options**, enable **Repeat Records**.
3. Drag a **Text** input element from the elements panel onto the canvas.
4. In the Text input element's properties, set **Field for Binding** to a merge field that points to the data source, such as `{Name}`.
5. Drag a **Text Area** input element from the elements panel onto the canvas.
6. In the Text Area input element's properties, set **Field for Binding** to the same merge field, `{Name}`.
7. Click **Preview**.
8. Change the value in the Text input element, and confirm that the Text Area input element's value updates to match.