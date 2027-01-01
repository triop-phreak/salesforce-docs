---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab855b07a621316066f54386c6d9d39d3e4a25e4bf86648cfedad1f59d11b983
title: Extend Data 360 by Using Custom Code with Code Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_code_extension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5905209eec9bcb1480cac7bbfc37e0cdb02216e9eb851d5fc3668f19333eec7a
description: With code extension, you can bring your custom Python code into Data 360 to extend Data 360's native capabilities. If native Data 360 features don't meet your business requirements, deploy your custom logic across supported Data 360 features such as batch data transforms. For example, if you need advanced data transformations for your business use case, you can deploy custom business logic to Data 360 to implement your requirements. Salesforce CLI with the Code Extension plugin and the Data Custom Code Python SDK work together as your local toolchain for Code Extension.
products:
  - Cross Cloud
release: "262"
---
# Extend Data 360 by Using Custom Code with Code Extension

With code extension, you can bring your custom Python code into Data 360 to extend Data 360's native capabilities. If native Data 360 features don't meet your business requirements, deploy your custom logic across supported Data 360 features such as batch data transforms. For example, if you need advanced data transformations for your business use case, you can deploy custom business logic to Data 360 to implement your requirements. Salesforce CLI with the Code Extension plugin and the Data Custom Code Python SDK work together as your local toolchain for Code Extension.

**Where:** This change applies to Data 360 Enterprise, Performance, Developer, and Unlimited editions.

**When:** This feature is available for batch data transforms starting in May 2026. Not available in Government Cloud.

**How:** Install Salesforce CLI, the Code Extension plugin, and the Data Custom Code Python SDK on your machine. Write your code and deploy it to a sandbox. Validate your code by invoking custom code: Create a batch data transform and then run it. Finally, move your code to production by using a data kit for processing production data.

#### See Also

- [_Salesforce Developer Help_: Use Custom Scripts in Data 360](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-script.html)
- [_Salesforce Help_: Billing Considerations for Code Extension](https://help.salesforce.com/s/articleView?id=sf.c360_a_billing_considerations_code_extension.htm&language=en_US)