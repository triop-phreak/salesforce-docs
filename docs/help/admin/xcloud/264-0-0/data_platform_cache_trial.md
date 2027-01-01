---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb9aaa73ad63bb0d2b9bb259a549dd568c99728ad30e7eef9dc60b026b9e7e0c
title: Request a Platform Cache Trial
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_platform_cache_trial.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_trial.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fecd44b8b2452b8b11d0be8a4159144ba67a2a982631c4f28605e7d473c439a
description: To test performance improvements by using Platform Cache in your own org, you can request trial cache for your production org. Enterprise, Unlimited, and Performance editions come with some cache, but adding more cache often provides greater performance. When your trial request is approved, you can allocate capacity to partitions and experiment with using the cache for different scenarios. Testing the cache on a trial basis lets you make an informed decision about whether to purchase cache.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Request a Platform Cache Trial

To test performance improvements by using Platform Cache in your own org, you can request trial cache for your production org. Enterprise, Unlimited, and Performance editions come with some cache, but adding more cache often provides greater performance. When your trial request is approved, you can allocate capacity to partitions and experiment with using the cache for different scenarios. Testing the cache on a trial basis lets you make an informed decision about whether to purchase cache.

Salesforce approves trial cache requests immediately and sends you an email to notify you that your Platform Cache trial is active. It can take a few minutes for you to receive the email. You receive 30 MB of trial cache space (10 MB if you have Developer Edition). If you need more trial cache space, contact Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can make up to 10 trial cache requests, and you must wait 90 days between trials.

After you request trial cache, you receive emails at the following intervals.

 
| Email Timing | Action Required |
| --- | --- |
| At activation | You can now allocate capacity to partitions and test the trial cache in your org. |
| Three days before expiration | Before expiration, be sure to reconfigure your partitions to deallocate the added trial space. |
| At expiration | The trial cache is removed from your org. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you haven’t deallocated enough space, Salesforce reduces your partition sizes to remove the granted trial cache space.

## Developer Edition Orgs

You can request trial cache for a Developer Edition org. After you sign up for the org, request trial cache from the Platform Cache Partition tool. ISVs who are using Developer Edition orgs to create managed packages can get 10 MB of trial cache for up to two Developer Edition orgs. ISVs can contact their Salesforce representative to get trial cache in Developer Edition orgs.

## Cache Reduction Algorithm

At the end of your trial period, Salesforce removes the granted trial cache space from your org. Before your trial ends, make sure that you’ve deallocated your trial cache space. You can deallocate space from the Platform Cache Partition tool by resetting partition allocations. If you don’t deallocate the cache space, Salesforce removes the granted cache using the following process.

- The system removes cache from the smallest non-default partition first.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The size of a partition is the total allocation for the partition, which includes org-wide cache and namespace-specific cache.
- The system then works its way through the partitions from smallest to largest in size. If multiple partitions have the same size, the system proportionally removes cache from these partitions.
- The system reduces partitions to a minimum size of 5 MB, unless all the trial cache space can’t be removed. In this case, partitions are reduced to 0 MB.
- The default partition (if it exists) is reduced last only if the trial cache space can’t be removed from all other partitions.

If unallocated space is present:

- If the amount of unallocated space is greater than the amount of space that must be removed, the system removes only unallocated space.
- If the amount of unallocated space is less than the amount of space that must be removed, the system removes the unallocated space first. The system then follows the cache reduction process to remove the remaining amount.

#### See Also

- [Request Additional Platform Cache](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_additional.htm&release=264.0.0&type=5 "You can request additional Platform Cache space to improve the performance of your application.")
- [Set Up a Platform Cache Partition with Provider Free Capacity](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache_setup_provider_capacity.htm&release=264.0.0&type=5 "Salesforce provides 3 MB of free Platform Cache capacity for security-reviewed managed packages. This is made available through a capacity type called Provider Free capacity and is automatically enabled in all Developer edition orgs.")
- [Cache Lightning Platform Data](https://help.salesforce.com/s/articleView?id=xcloud.data_platform_cache.htm&release=264.0.0&type=5 "Using the Platform Cache can enable applications to run faster because they can store reusable data in memory. Applications can quickly access this data, removing the need to duplicate calculations and requests to the database on subsequent transactions.")