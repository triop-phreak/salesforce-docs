---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2572c3e1b51800ab94845cc9ac5393aed06cdced77fab0c70b375857764d37d9
title: Populate Cache Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-populate-cache-job.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-populate-cache-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b04d489bcf2cb975df818100c68da240f2d32ea48eecb067ba9ad1ba52fae12
products:
  - Industry Solutions
---
# Populate Cache Job

Since anonymous customers spend most of their time browsing, Digital Commerce provides the ability to populate the cache in advance to ensure their first visit is a highly productive visit. This is referred to as inorganically creating the cache. Digital Commerce does this by executing the Populate API Cache job. This job populates cache entries related to Get Offers and Get Offer Details APIs for anonymous users.

## Prerequisites

Before you begin the populate cache job, prepare your org for [Digital Commerce API Caching](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-preparing-digital-commerce-api-caching.md).

- You have [created product offerings within the product designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm) by specifying their name, structure, pricing, attributes, etc.

- You have [created a sales catalog](https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_catalogs.htm) for the product offerings.

- Do not modify your catalog or product offerings until you have executed all of the populate cache APIs listed in the next section. For example, do not make a Catalog Profile API call, remove products from your sales catalog, and then use the Rule Set Combinations API.

## Administration

There are two ways to execute the Populate Cache jobs. You can decide which method to choose based on the size of your catalog and the time it takes to execute each job.

**important:** Avoid mixing or interrupting cache management APIs with cache management batch jobs and vice-versa. Choose a method for executing cache management and maintain a consistent execution pattern.

- A [batch process](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-populate-cache-batch-process.md) named Populate API Cache, available through the CMT Administration UI.

  Each job works by executing several different APEX jobs. The APEX jobs are executed sequentially.

- [Populate Cache API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-populate-cache-apis.md), available as REST APIs.

  These are Cache Management APIs that can make API calls in parallel, which can dramatically speed up the process of populating your cache.

**important:** - The populate cache job always runs in Greenwich Mean Time (GMT) time zone. Ensure that the dates and times in your database are stored in GMT and not in your local time zone.
- The behavior of the GetOfferDetails API depends on how the DC Populate Cache job is executed:

  - Separate Execution

    - Each catalog is processed independently with its own `snapshotId`.
    - Offers are only available in their respective catalogs.
    - Even with a shared `defaultPriceList`, OfferDetails are not shared.
    - This is because `CachedAPIResponse` entries are tied to individual catalog `snapshotIds`.

  - Bulk Execution

    - All catalogs share a single `snapshotId`.
    - Offers are available across all catalogs with the same `defaultPriceList`.
    - Ensures consistent OfferDetails availability across catalogs.
