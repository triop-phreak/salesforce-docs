---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56605a4519bbf102f41a72ab9dd71b6d925b176e249310f9c59f57ed4439b337
title: What to Know About Using the Guided Transfer Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_what_to_know.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_what_to_know.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4062eaf11542797001cae4fa22eeeeb37043c7d534a950e06cde549728690615
description: Before you start a guided transfer of Marketing Cloud Personalization data, review the requirements and the sequence of steps. Complete the steps in order, because you can’t send your converted sitemap to Data 360 until you deploy your metadata.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# What to Know About Using the Guided Transfer Process

Before you start a guided transfer of Marketing Cloud Personalization data, review the requirements and the sequence of steps. Complete the steps in order, because you can’t send your converted sitemap to Data 360 until you deploy your metadata.

## Guided Transfer Requirements

Before you start the guided transfer, make sure that:

- Your Marketing Cloud Personalization dataset is connected to a Salesforce org with Data 360 provisioned.
- In Marketing Cloud Personalization, you have the Account Admin role or a custom role that includes the Perform account administrator tasks permission. Without this permission, the Guided Transfer steps don’t appear.
- You're an admin in the connected Salesforce org, or you have all of these:
    - A Salesforce user license, such as the Standard User profile
    - The Data Cloud permission set license and the Data Cloud Architect permission set
    - The Modify Metadata Through Metadata API Functions system permission, assigned through a permission set
- The catalog and profile objects for your dataset are configured in Marketing Cloud Personalization.
- If you plan to deploy to a data space other than the default, the data space already exists in Data 360.

## Guided Transfer Process Overview

You complete the guided transfer using two Settings pages in Marketing Cloud Personalization: the **Guided Transfer** page and the **Sitemap Converter** page.

  
| Step | Task | Where |
| --- | --- | --- |
| 1 | Create an External Client App for your dataset. | Your Salesforce org |
| 2 | Connect your dataset to the org. | **Guided Transfer** page |
| 3 | Choose the data space to deploy into. | **Guided Transfer** page |
| 4 | Deploy your metadata. The deployment creates the Data 360 web connector, data streams, data lake objects (DLOs), and data model objects (DMOs) for your dataset. | **Guided Transfer** page |
| 5 | Convert your sitemap and send it to Data 360. | **Sitemap Converter** page |
| 6 | Confirm that web engagement events are arriving in Data 360. | Data 360 |

#### See Also

- [_Salesforce Help:_ External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&type=5&language=en_US)
- [Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5 "Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.")