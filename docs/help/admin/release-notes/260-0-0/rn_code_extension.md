---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79ab6e3622acb43845133107c5c11003a559f4ad3df5a4c9b57d95de80ec9459
title: Extend Data 360 by Using Custom Code with Code Extension (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_code_extension.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12b016b8948cce9460f36c8e7765b6c85620bfedbc9701fa2acce1de1151e2ca
description: With code extension, you can bring your custom Python code into Data 360 to extend Data 360's native capabilities. If native Data 360 features don't meet your business requirements, deploy your custom logic across supported Data 360 features such as batch data transforms. For example, if you need advanced data transformations for your business use case, you can deploy custom business logic to Data 360 to implement your requirements. Data Custom Code SDK is the toolkit for creating and validating custom code for code extension.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Extend Data 360 by Using Custom Code with Code Extension (Beta)

With code extension, you can bring your custom Python code into Data 360 to extend Data 360's native capabilities. If native Data 360 features don't meet your business requirements, deploy your custom logic across supported Data 360 features such as batch data transforms. For example, if you need advanced data transformations for your business use case, you can deploy custom business logic to Data 360 to implement your requirements. Data Custom Code SDK is the toolkit for creating and validating custom code for code extension.

**Where:** This change applies to Data 360 Enterprise, Performance, Developer, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Code extension is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Beta Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available for batch data transforms starting in February 2026.

**How:** Install Data Custom Code SDK. Write your code and deploy it to a sandbox. Validate your code by invoking custom code by creating a batch data transform and running it by running the batch data transform. Finally, move your code to production by using a data kit for processing live data.

#### See Also

- [_Salesforce Developer Help_: Use Custom Scripts in Data 360 (Beta)](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-script.html)
- [_Salesforce Help_: Billing Considerations for Code Extension (Beta)](https://help.salesforce.com/s/articleView?id=sf.c360_a_billing_considerations_code_extension.htm&language=en_US)