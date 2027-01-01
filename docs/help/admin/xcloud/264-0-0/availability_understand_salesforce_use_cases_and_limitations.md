---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de56dfa9963c7013eb3099c2f9252790636df2960cdfd63b442236591801c524
title: Understand Salesforce Use Cases and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_understand_salesforce_use_cases_and_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_understand_salesforce_use_cases_and_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 548f22b3fcd86d7fdb753f5dc614363fb1b337a07542e75f051709b916faf46e
description: As a highly customizable platform, consider Salesforce use cases and limitations during implementation.
products:
  - Cross Cloud
release: "264"
---
# Understand Salesforce Use Cases and Limitations

As a highly customizable platform, consider Salesforce use cases and limitations during implementation.

One of the benefits of Salesforce is how customizable it is to support your business, its processes, and your team. Availability can be impacted if your org is implemented without following Salesforce's recommendations and knowing the platform’s limitations.

Before implementation, determine how your company plans to use Salesforce and how those plans align with the intended use of the platform. Use [Salesforce Help](https://www.help.salesforce.com) and [Salesforce Developer Documentation](https://developer.salesforce.com/docs) to learn how Salesforce recommends implementing and using specific features and products. For specific use cases that aren’t documented in Salesforce Help, consult with the [Trailblazer Community](https://trailhead.salesforce.com/en/trailblazercommunity) to glean best practices from other customers in similar situations. You can also use the [AppExchange](https://appexchange.salesforce.com/) to find experts and ready-made solutions.

Additionally, understand the different limitations that Salesforce purposefully set. For example, because the Salesforce platform is a multi-tenant environment, transaction and governor limits exist to prevent code and processes from monopolizing shared resources. Knowing these limits exist and what the limits are is important to ensure that your org runs efficiently and reliably and is highly available.

#### See Also

- [Process Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.process_considerations.htm&type=5&language=en_US)
- [Einstein Activity Capture Considerations](https://help.salesforce.com/s/articleView?id=sales.aac_setup_things_to_know.htm&type=5&language=en_US)
- [_Salesforce Developers_: Apex Transactions and Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_intro.htm&_ga=2.154873784.1023284107.1667495191-183618381.1663089978)
- [_Trailhead_: Discover Use Cases for the Platform](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_discovering)