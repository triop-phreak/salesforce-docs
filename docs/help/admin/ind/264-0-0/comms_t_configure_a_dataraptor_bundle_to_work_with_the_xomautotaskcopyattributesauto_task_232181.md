---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ee2909e472402f2054510c101dafc07160e73d37e54f61e64b31ff078256c3
title: Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2417612e1410a37d8b5f21730259283ff2b3f301f3cf89478e76f3cf1c3a11a7
description: To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task

To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.

Before You Begin

Create the `XOMAutoTaskCopyAttributes` item implementation for the auto task. You only have to do this one time in your org, no matter how many times you use the auto task to pass values. See [Create the XOMAutoTaskCopyAttributes Item Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_item_implementation_232141.htm&release=264.0.0&type=5 "Create the XOMAutoTaskCopyAttributes item implementation before using an auto task to pass values to a fulfillment request line.")

Create the DataRaptor bundle. For sample JSON to use in the DataRaptor bundle.

[Create the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_auto_task_232215.htm&release=264.0.0&type=5 "Create the XOMAutoTaskCopyAttributes auto task, and add it to an orchestration plan definition, to send attribute values to a fulfillment request line.")

- **[Sample DataRaptor JSON for the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5)**  
    When setting up the XOMAutoTaskCopyAttributes auto task, use JSON like the samples on this page.

## Sample DataRaptor JSON for the XOMAutoTaskCopyAttributes Auto Task

When setting up the XOMAutoTaskCopyAttributes auto task, use JSON like the samples on this page.

The DataRaptor bundle that you create must be an extract type, and you must save the DataRaptor bundle ID to use in the auto task that you configure later.

The JSON that goes to your DataRaptor looks like this sample code (but includes all the attributes and values associated with your fulfillment request line):

```json
{
  "frl_id": "ID",
  "product_id": "01t3t000004ijncAAA",
  "product_code": "VLO_ACTIV_SPEC",
  "fr_id": "a2O3t0000090wLTEAY",
  "inventory_item_id": "",
  "action": "Add",
  "sub_action": "",
  "supplemental_action": "",
  "billing_account": "01t3t000004ijncAAA",
  "service_account": "0013t00001dBYMEAA4",
  "order_id": "8013t000001k4uBAAQ",
  "attrs": {
    "MSISDN": "123456789",
    "another attribute": "value"
  }
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note You can copy this code and paste it in the Sample Input JSON when creating your DataRaptor.

The JSON code that your DataRaptor returns (that is, the output) must look like this sample code. You can add as many attribute and value pairs as you like:

```json
{
  "attrs": {
    "vlo_msisdn": "11111",
    "attribute_code": "attribute_value"
  }
}
```