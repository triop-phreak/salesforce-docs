---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15dbee823fb769c6998579b85462e3416ffcdc960c4bcac6804187d36bd78f02
title: Send Data to the Error Log (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_send_data_to_the_error_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_send_data_to_the_error_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb5c295ea730aa048b002c68992c9dd19e9424cd1f547be204a24205a107c10
description: For the managed package runtime, by default, the input to a failed step is sent to the InputData__c field in a Vlocity Error Log Entry SObject record. You can send data to a different Vlocity Error Log Entry field if a step fails.
products:
  - Omnistudio
release: "264"
---
# Send Data to the Error Log (Managed Package)

For the managed package runtime, by default, the input to a failed step is sent to the InputData\_\_c field in a Vlocity Error Log Entry SObject record. You can send data to a different Vlocity Error Log Entry field if a step fails.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the step, under Failure Response, click **Add Key/Value Pair**.
2. Enter a **Key** that matches the name of the Vlocity Error Log Entry field without the \_\_c suffix.
    
    For example, to send data to the ErrorMessage\_\_c field, set the **Key** to ErrorMessage.
    
    This name-matching procedure also works for any custom fields you add to the Vlocity Error Log Entry SObject. For example, if you add a custom field named LongTextMessage\_\_c, use a Failure Response **Key** of LongTextMessage.
3. For the **Value**, enter text that describes the error, such as Name not found.
4. To view Vlocity Error Log Entry SObject records, you can:
    
    - Go to Tabs in Setup, and create a new Custom Tab for the Vlocity Error Log Entry SObject. For details, see [Create a Custom Object Tab](https://help.salesforce.com/articleView?id=creating_custom_object_tabs.htm&amp;type=5&language=en_US) in the Salesforce help.
    - Create a Lightning Record Page for Vlocity Error Log Entry records.