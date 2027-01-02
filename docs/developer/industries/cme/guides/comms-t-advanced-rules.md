---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59420eb71ae1278b63d09f9566ab80db565938af5f76b89deb3e90e120549ce4
title: Advanced Rules with Digital Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-advanced-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-advanced-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f59b1e914c5a9aaffcaa257302ea88f492d71d19d9cc580bb8f700da890fae
products:
  - Industry Solutions
---
# Advanced Rules with Digital Commerce

The Digital Commerce API caching leverages the advanced rules framework. Advanced rules determine the product configuration and relationships by applying Entity Filters. Advanced rules support the ability to create Entity Filters for product relationships.

For more information, see [Advanced Rules Framework](https://help.salesforce.com/s/articleView?id=ind.comms_advanced_rules_framework.htm).

Advanced rules are supported within the configure and basket operations.

![Customer SLA Rule Set](https://developer.salesforce.com/docs/media/dc_advanced_rules.png)

The following advanced rules are supported for Digital Commerce:

- [Defining Advanced Rules Using Configuration Type](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-defining-advanced-rules-using-configuration-type.md), which supports product relationships. You can create entity filters for product relationships.

- [Defining Advanced Rules Using Attribute Configuration Type](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-defining-advanced-rules-using-attribute-configuration-type.md), which lets you define advanced rules using the product configuration procedure. You can also use advanced rules to create entity filters.

The following advanced rules are not applicable for Digital Commerce:

- Pricing - For Digital Commerce APIs, use [Pricing Plan](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_plans_in_epc.htm) or [Tightest Match](https://help.salesforce.com/s/articleView?id=ind.comms_tightest_match.htm).

- Eligibility - see [Context Eligibility Rules with Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-context-eligibility-rules.md).

- Availability - with Digital Commerce
