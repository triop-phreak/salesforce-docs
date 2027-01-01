---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da00e01eb733b6a92b3af2e1228fc77d206dc6caa95b523b3760ac93f9969fa0
title: Overview of Extending the Asynchronous System Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_overview_of_extending_the_asynchronous_system_interface_236582.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_extending_the_asynchronous_system_interface_236582.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c40c9fae75052d38fe7c6799f1d4bfac091afa4e5c67fb0bac9566c7975cac6a
description: Services and customers can extend the functionality of the XOMAsyncSystemInterface class to add more functionality, such as applying logic to determine if a response is good or bad.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Overview of Extending the Asynchronous System Interface

Services and customers can extend the functionality of the XOMAsyncSystemInterface class to add more functionality, such as applying logic to determine if a response is good or bad.

XOMAsyncSystemInterface.processResponse and XOMAsyncSystemInterface.processResponseDeferred are virtual, which enables you to override those methods and customize the processing. You can create a new customized class to call by using a new REST endpoint. This enables custom callback, and also enables you to customize the processing of the callout itself. This means you can write your own class and extend the default out of box functionality, for example, you can log the request and response, or save them in custom fields for later inspection.

## Next Steps

Extend the asynchronous system interface: See [Extend the Asynchronous System Interface](https://help.salesforce.com/s/articleView?id=ind.comms_t_extend_the_asynchronous_system_interface_236590.htm&release=264.0.0&type=5 "You can extend the functionality of the XOMAsyncSystemInterface class to add more functionality, such as applying logic to determine if a response is good or bad.")