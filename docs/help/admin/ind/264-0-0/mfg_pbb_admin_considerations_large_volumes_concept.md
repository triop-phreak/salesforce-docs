---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d85e5d560ff8a3cb2165dfacf57108b65b67c4567e34b32e7a41d805d1b0d1a
title: Considerations for Program Based Business When Processing Large Volumes of Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pbb_admin_considerations_large_volumes_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pbb_admin_considerations_large_volumes_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2616370a24def338b322d2a615936244abade372f17ac121297fe117c6535ff7
description: Program Based Business uses Data Processing Engines to generate manufacturing program component forecasts. The data volumes in the manufacturing program forecast fact, manufacturing program variant forecast fact, and manufacturing program component forecast fact records play a crucial role in determining the time taken to generate these forecasts.
products:
  - Manufacturing
release: "264"
---
# Considerations for Program Based Business When Processing Large Volumes of Data

Program Based Business uses Data Processing Engines to generate manufacturing program component forecasts. The data volumes in the manufacturing program forecast fact, manufacturing program variant forecast fact, and manufacturing program component forecast fact records play a crucial role in determining the time taken to generate these forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The number of forecast fact records is a scalar multiple of all relevant dimensions. For example, the number of manufacturing program forecast fact records is 50\*10\*36\*3 = 54000, for a manufacturing program with these values:

- Manufacturing program records: 50
- OEM products, for example, cars: 10
- Product variant SKUs, for example, Alpha, Gamma, Delta: 80
- Program Component SKUs, for example, engines: 10
- Periods: 36
- Locations: 3

For the above manufacturing program, the number of manufacturing program variant forecast fact records is 50\*80\*36\*3 = 432,000, and the number of manufacturing program component forecast fact records is 50\*80\*10\*36\*3 = 4,320,000.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

The forecast formula baseline calculation has a significant impact on the time taken to calculate forecasts.

The out-of-the-box forecast fact objects support higher data volumes compared to custom fact objects.

Keep these limits in mind when using Program Based Business. The standard fiscal calendar is used to come up with these recommendations.

  
| Type | Recommended Limit for Small Orgs (Up to 4 million records) | Recommended Limit for Large Orgs (Up to 55 million records) |
| --- | --- | --- |
| Manufacturing Programs | 50 | 150 |
| Products | 100 | 200 |
| Periods | 36 | 60 |
| Manufacturing Program Forecast Facts | 54000 | 450000 |
| Manufacturing Program Variants | 432000 | 5850000 |
| Manufacturing Program Components | 4320000 | 58500000 |
| Product Related Materials | 40000 | 195000 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To load large volumes of data, the manufacturing program grid may take more than two seconds.

## Best Practices

These are some of the best practices for using Program Based Business.

- When processing large volumes (for example, 60 million records), split the data into smaller batches based on criteria such as region, manufacturing program, product, or product category.
- For Data Processing Engines, an export capacity of 1 GB of CSV file data per day is included in an org. For out-of-the-box Data Processing Engine templates, this capacity translates to 2.67 GB for 9 million records, and therefore, you can process up to 3 million forecast fact records in a single day with one org. To process more than 3 million records in a day, purchase additional processing capacity by using the Salesforce Data Pipelines AddOn license.
- Archive or purge the forecast records that you no longer need.