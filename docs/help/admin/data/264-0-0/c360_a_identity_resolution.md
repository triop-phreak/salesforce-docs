---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e3c9a337247ad4405c655ab01cbe1bda860bba11bcc8dad73ada39b0dcddbc6
title: About Identity Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d01c22683e84322f0486f705f9f56584641cdfdc70e20a7f0f2d8a4d946baa9
description: Identity resolution is the processing engine that generates unified profiles from source profile data stored in Data 360. Unified profiles act as a system of reference to unlock our source data. Understand how and when source profiles are processed and what you can do with unified profile output.
products:
  - Data 360
release: "264"
---
# About Identity Resolution

Identity resolution is the processing engine that generates unified profiles from source profile data stored in Data 360. Unified profiles act as a system of reference to unlock our source data. Understand how and when source profiles are processed and what you can do with unified profile output.

## The Unified Profile Key Ring

Unified profiles are keys that help you unlock your data, but they aren’t golden records. Unified profiles give you the most complete, accurate, and robust picture of each customer built from all of your source profile data about an individual or account. Identity resolution doesn’t pick winning values or override any existing data while unifying profiles.

Think about each unified profile like a ring of keys. Each ring contains one or many keys that all belong to the same person or business. Each key on the key ring fits into a different lock. In this analogy, your unified profile is a key ring that contains a key to a source record. You can use the keys to unlock a single record or many records in order to use the data contained in the records.

![Image of a ring on which several source identities are attached, making a visual anlogy to a ring of keys.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/identity_resolution_key_ring_analogy.png)

With your unified profile key ring, you can identify all the records that belong to an individual or business, and find the keys that let you access data about them. The unified profile key ring allows you to build a holistic view of your customer without requiring you to merge data into a single “best” record. This system of reference lets you decide which data is most important for any given purpose. It also allows you to select different views of the customer for different use cases.

Review these resources for a deeper dive into the identity resolution key ring analogy.

- Medium: [Looking Beyond the Golden Record: Unified Profiles in Salesforce Data 360](https://medium.com/@derrick.ellis/looking-beyond-the-golden-record-unified-profiles-in-salesforce-data-cloud-ec23bf17bfb5)
- Salesforce Admin Blog: [Rethinking the Golden Record: The Advantages of Data Cloud’s Unified Profile](https://admin.salesforce.com/blog/2025/rethinking-golden-record-advantages-of-data-cloud-unified-profile)
- Trailhead: [Get to Know Unified Profiles](https://trailhead.salesforce.com/content/learn/modules/data-and-identity-in-salesforce-cdp/get-to-know-unified-profiles)

- **[Identity Resolution Terminology](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_terms.htm&release=264.0.0&type=5)**  
    Understand what terms like rulesets and unified objects mean when used in the context of identity resolution.
- **[Processing Frequency for Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_processing_frequency.htm&release=264.0.0&type=5)**  
    Identity resolution processes rulesets as frequently as every 60 minutes to 24 hours, depending on the data source. Each data source is processed on its own timeline according to when data is received and how many changes accumulate.
- **[Real-Time Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_real_time.htm&release=264.0.0&type=5)**  
    Real-time identity resolution identifies customers in milliseconds so you can personalize your site or communications during an engagement.
- **[Billing Considerations for Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_identity_resolution.htm&release=264.0.0&type=5)**  
    Use of identity resolution impacts the consumption of credits used for billing in these usage types.

#### See Also

- [_Salesforce Help_: Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset.htm&release=264.0.0&type=5 "Rulesets contain match and reconciliation rules that tell the customer data platform how to link multiple sources of data into a unified profile. Unified profile information is stored in data model objects created by the ruleset.")