---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a69844d00c690485f52cf66a26a3800dea7f059d9cf6e126f4b3d33e19809c4
title: Request Additional Platform Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_platform_cache_additional.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_additional.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e02464ccfb9c8b7fdee8ba96054b905fb64de4b152aafff6e69288b5aba438a
description: You can request additional Platform Cache space to improve the performance of your application.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Request Additional Platform Cache

You can request additional Platform Cache space to improve the performance of your application.

Platform Cache is available to customers with Enterprise Edition orgs and above. The following editions come with some default cache space, but often, adding more cache gives even greater performance enhancements.

- Enterprise Edition (10 MB by default)
- Unlimited Edition (30 MB by default)
- Performance Edition (30 MB by default)

To determine how much cache would be beneficial to your applications, you can request trial cache and try it out in your org. Platform Cache can improve performance in the following situations, among many others.

- Orgs with a large amount of Apex customization
- Orgs with large numbers of concurrent users
- Orgs or applications with complex calculations or queries

In addition, ISVs can request additional cache for use with the applications they provide to customers.

Cache space is available in 10-MB blocks, with an annual subscription. To request additional Platform Cache, contact your Salesforce representative.

#### See Also

- [Request a Platform Cache Trial](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_trial.htm&release=264.0.0&type=5 "To test performance improvements by using Platform Cache in your own org, you can request trial cache for your production org. Enterprise, Unlimited, and Performance editions come with some cache, but adding more cache often provides greater performance. When your trial request is approved, you can allocate capacity to partitions and experiment with using the cache for different scenarios. Testing the cache on a trial basis lets you make an informed decision about whether to purchase cache.")
- [Set Up a Platform Cache Partition with Provider Free Capacity](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_setup_provider_capacity.htm&release=264.0.0&type=5 "Salesforce provides 3 MB of free Platform Cache capacity for security-reviewed managed packages. This is made available through a capacity type called Provider Free capacity and is automatically enabled in all Developer edition orgs.")
- [Cache Lightning Platform Data](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache.htm&release=264.0.0&type=5 "Using the Platform Cache can enable applications to run faster because they can store reusable data in memory. Applications can quickly access this data, removing the need to duplicate calculations and requests to the database on subsequent transactions.")