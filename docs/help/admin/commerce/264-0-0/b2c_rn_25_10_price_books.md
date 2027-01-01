---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db2d21ee7caf0285e14f34f638a0864a01ec60030046bebd426fda37d8c4942b
title: Make Targeted Price Adjustments Within Individual High-Scale Price Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_price_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_price_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1c6f64db58140940ffe46d6f3745bc27853dea8389f983459187d88e6630ef
description: Adjust prices within a specific price book without having to replicate all price books. Previously, you had to replicate all high-scale price books when moving from a staging to production or development instance. Now you can make targeted pricing changes to your production data for multiple regions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Make Targeted Price Adjustments Within Individual High-Scale Price Books

Adjust prices within a specific price book without having to replicate all price books. Previously, you had to replicate all high-scale price books when moving from a staging to production or development instance. Now you can make targeted pricing changes to your production data for multiple regions.

**Where:** This change applies to read-only price books in B2C Commerce.

**How:** You can replicate up to 25 individual price books. To replicate an individual high-scale price book in Business Manager, go to **Administration** | **Operations** | **Jobs**. Click **New Job**, and configure the ExecuteDataReplication job step. See [Create a Job in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&type=5&language=en_US).

Or, directly modify the ExecuteDataReplication Job Step to specify the high-scale price book ID that you want to replicate. See [Job Step ExecuteDataReplication](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/jobstepapi/html/index.html?target=jobstep.ExecuteDataReplication.html). Example:

```
{  
"data_replication_configuration": {
    "target": "production",
    "type": "transfer_and_publish",
    "tasks": {
      "global": {
        "price_books": {
          "usd-prices": true,
          "eur-prices": true
        }
      }
    }
  }
}
```