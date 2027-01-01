---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28ebcec56ee6027b9442d7a0f38704a7c1054d0b94669669c9ac6c4892e8820e
title: Configure the CPQPartition Platform Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_cpqpartition_platform_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_cpqpartition_platform_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2e89b5edb4b8b4b7b240a0a980936d21b585d38670266d2f9d6913e9523e40e
description: The CPQPartition platform cache can help keep your quoting processes running smoothly. Configure the CPQPartition platform cache to improve performance by caching product and pricing data.
products:
  - Insurance
release: "264"
---
# Configure the CPQPartition Platform Cache

The CPQPartition platform cache can help keep your quoting processes running smoothly. Configure the CPQPartition platform cache to improve performance by caching product and pricing data.

1. From Setup, in the Quick Find box, enter Platform, and then select **Platform Cache**.
2. On the Platform Cache Partition page, if the CPQPartition appears in the list, go to step 3. If the CPQPartition doesn't appear in the list, go to [Create a Platform Cache Partition](https://help.salesforce.com/s/articleView?id=ind.insurance_create_the_cpqpartition_platform_cache.htm&release=264.0.0&type=5 "The Insurance managed package comes with a platform cache partition and you can create a new one if needed.").
3. Next to CPQPartition, click **Edit**.
4. In the Session Cache Allocation list, in the Organization box, enter a number between one and five. One is recommended.
5. In the Org Cache Allocation list, in the Organization box, enter a number between one and five. One is recommended.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Insurance doesn't use CPQ to build its products like some other clouds do, but it does use some basic CPQ functionality to support quoting. Read [Configuring CPQ Platform Cache](https://help.salesforce.com/s/articleview?id=ind.comms_configuring_cpq_platform_cache.htm&type=5) in our Communications cloud documentation to learn more about how the platform cache is used in Industries orgs.

- **[Create the CPQPartition Platform Cache](https://help.salesforce.com/s/articleView?id=ind.insurance_create_the_cpqpartition_platform_cache.htm&release=264.0.0&type=5)**  
    The Insurance managed package comes with a platform cache partition and you can create a new one if needed.
- **[Enable the CPQ Cache](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_the_cpq_cache.htm&release=264.0.0&type=5)**  
    To help your census rating flows run efficiently, enable the CPQ Cache after you enable the CPQPartition platform cache.