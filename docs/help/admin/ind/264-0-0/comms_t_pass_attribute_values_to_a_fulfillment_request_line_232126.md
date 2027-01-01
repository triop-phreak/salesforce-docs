---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50402221a5b49923f156cfbb78cd00efcb36cbbd92097985a0b4973073adc301
title: Pass Attribute Values to a Fulfillment Request Line
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_pass_attribute_values_to_a_fulfillment_request_line_232126.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_pass_attribute_values_to_a_fulfillment_request_line_232126.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdaed521cb6bcb274322120278a9ae6eed54433f898ec19df183912480ca2e57
description: Use the XOMAutoTaskCopyAttributes auto task to extract values and pass them to a fulfillment request line.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Pass Attribute Values to a Fulfillment Request Line

Use the XOMAutoTaskCopyAttributes auto task to extract values and pass them to a fulfillment request line.

Sometimes an orchestration plan definition requires that attribute values are passed to a fulfillment request line. For example, let's say that fulfillment needs a phone number that can't be entered by the fulfillment operator at the time of the order. Order Management allows you to set up an auto task that passes that attribute on to the downstream fulfillment request line.

To set it up, you create an auto task, which calls a DataRaptor. The DataRaptor extracts the values from the source, then passes them to the destination. These steps walk you through the specifics:

1. One time only: Create the item Implementation for the auto task. After this implementation is created, it never needs to be created again, no matter how many times you follow the other steps on this page. See [Create the XOMAutoTaskCopyAttributes Item Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_item_implementation_232141.htm&release=264.0.0&type=5 "Create the XOMAutoTaskCopyAttributes item implementation before using an auto task to pass values to a fulfillment request line.")
2. Create a DataRaptor. This DataRaptor extracts the source values, and specifies the attributes for the fulfillment request line where those values are to be sent. See [Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5 "To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.")
3. Create the auto task (orchestration item). This auto task calls the DataRaptor that you created in step 2. See [Create the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_auto_task_232215.htm&release=264.0.0&type=5 "Create the XOMAutoTaskCopyAttributes auto task, and add it to an orchestration plan definition, to send attribute values to a fulfillment request line.")

- **[Create the XOMAutoTaskCopyAttributes Item Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_item_implementation_232141.htm&release=264.0.0&type=5)**  
    Create the `XOMAutoTaskCopyAttributes` item implementation before using an auto task to pass values to a fulfillment request line.
- **[Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5)**  
    To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.
- **[Create the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_auto_task_232215.htm&release=264.0.0&type=5)**  
    Create the XOMAutoTaskCopyAttributes auto task, and add it to an orchestration plan definition, to send attribute values to a fulfillment request line.