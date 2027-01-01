---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da029f058a12f8591a15fc3dfb17af670300b49d31ad10923fb7d50e67d698d2
title: Determine Which Data to Include in the Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_rowlevel_example_recordownership_determinedata.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_recordownership_determinedata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 096c2e8bdbd814b971fad6776c61636260b570e9276149e2d4777e41d0190d4d
description: First, determine what data you want to include in the dataset. For this example, you will create a Targets dataset that contains all sales targets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Determine Which Data to Include in the Dataset

First, determine what data you want to include in the dataset. For this example, you will create a Targets dataset that contains all sales targets.

You will obtain sales targets from the CSV file shown below.

   
| AccountOwner | Region | Target | TargetDate |
| --- | --- | --- | --- |
| Tony Santos | Midwest | 10000 | 1/1/2011 |
| Lucy Timmer | Northeast | 50000 | 1/1/2011 |
| Lucy Timmer | Northeast | 0 | 12/1/2013 |
| Bill Rolley | Midwest | 15000 | 1/1/2011 |
| Keith Laz | Southwest | 35000 | 1/1/2011 |
| Lucy Timmer | Southeast | 40000 | 1/1/2011 |

If you were to create the dataset without implementing row-level security, any user that had access to the dataset would be able to see the sales targets for all account owners. For example, as shown below, Keith would be able to view the sales targets for all account owners.

![Keith can view the sales targets for all account owners.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_salestargets_keith_nopredicate_csv.png)

You need to apply row-level security to restrict access to records in this dataset.