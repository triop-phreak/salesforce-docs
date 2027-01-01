---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b46cf63b8450c9336a4a1e1fef56ab80ac09832a7a3b51f79113adca50a8d03
title: Create Record Alerts Using Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_set_up_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_set_up_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f3fc94cc9401153bd44688f082db53e6f9667f6dbeb0adbe523068ad5f27356
description: Use the Business Rules Engine to define the criteria to show a record alert when a record meets specified conditions. To use this feature, first set up the Business Rules Engine.
products:
  - Manufacturing
release: "264"
---
# Create Record Alerts Using Business Rules Engine

Use the Business Rules Engine to define the criteria to show a record alert when a record meets specified conditions. To use this feature, first set up the Business Rules Engine.

Set up [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US).

- **[Assign Business Rules Engine Permissions](https://help.salesforce.com/s/articleView?id=ind.record_alerts_permissions_business_rules_engine.htm&release=264.0.0&type=5)**  
    Assign your users the permissions needed to configure a record alerts expression.
- **[Show the Record Alert Tabs](https://help.salesforce.com/s/articleView?id=ind.record_alerts_show_tabs.htm&release=264.0.0&type=5)**  
    Show the Record Alert Template and Record Alert Data Source Expression Set Definition tabs in Salesforce.
- **[Create a Record Alert Template](https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_template.htm&release=264.0.0&type=5)**  
    Create a record alert template that shows in the Alerts FlexCard when a record meets the conditions in the record alert expression set.
- **[Create an Object Field Alias](https://help.salesforce.com/s/articleView?id=ind.record_alerts_object_field_aliases.htm&release=264.0.0&type=5)**  
    Create a field alias for the field that triggers the record alert in the expression set. To use object fields as variables in expression sets, the fields must have field aliases defined.
- **[Create a Record Alert Expression Set](https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_expression_set.htm&release=264.0.0&type=5)**  
    Using Business Rules Engine, build an expression set that triggers the Record Alert Template to show when a record meets the conditions in the expression set. You can also limit showing the alert only to users with a certain profile or role using the Get User Data element.
- **[Create a Record Alert Data Source](https://help.salesforce.com/s/articleView?id=ind.record_alerts_business_rules_engine_data_source.htm&release=264.0.0&type=5)**  
    Create a data source with record type Business Rules Engine. A Business Rules Engine data source allows a record alert to show in the Alert Flexcard when a record alert is created based on the Business Rules Engine logic.
- **[Link a Record Alert Data Source Expression Set Definition](https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source_expression_set_definition.htm&release=264.0.0&type=5)**  
    Link your expression set and the object in your expression set.