---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6e8da4033f74557bd891cfa4d63561f267289ddedec648326c8f13ec6bdf029
title: Embed Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pfs_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pfs_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f078e944f84926612e25bc21a098898a950705a3523bb3ac01edeb5fda4c3bb0
description: The Service Cloud data bundle and Field Service data bundles create the Field Service data streams and data mappings. When you install Proactive Asset Service, the Field Service data model objects provide the data for visualization in CRM Analytic dashboards.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Embed Dashboards

The Service Cloud data bundle and Field Service data bundles create the Field Service data streams and data mappings. When you install Proactive Asset Service, the Field Service data model objects provide the data for visualization in CRM Analytic dashboards.

Refer to [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?language=en_US&id=sf.bi_embed_lightning.htm&type=5) and [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&type=5&language=en_US) for more information on CRM Analytics dashboards.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_important.png)

Important Only the Asset record home page is supported. The $Id in the Dashboard Filter String must refer to the Asset ID of the current page.

1. View the record home page of an asset. Click **Edit Page** and drag a **CRM Analytics Dashboard** to the record home page. Select the dashboard created in the step **Install and Enable Proactive Asset Service Intelligence** on the setup page.
2. Click **Filter String** and copy the Dashboard Filter String to show data for the current Asset ID.
3. **Save** the Asset record home and exit the Lightning App Builder.

## Dashboard Filter String

```
{
    "cdpObjects": {
        "AssetHealthScore__cio":[
            {
                "fields":["assetid__c"],
                "filter": {
                    "operator": "in", 
                    "values":["$Id"] 
                }
            }
        ],
        "AssetAgeKPI__cio":[
            {
                "fields":["assetid__c"],
                "filter": {
                    "operator": "in", 
                    "values":["$Id"] 
                }
            }
        ],
        "TotalUsageKPI__cio":[ 
            {
                "fields":["assetid__c"],
                "filter": {
                    "operator": "in", 
                    "values":["$Id"] 
                }
            }
        ],
        "RecentRepairsKPI__cio":[ 
            {
                "fields":["assetid__c"],
                "filter": {
                    "operator": "in", 
                    "values":["$Id"] 
                }
            }
        ]
    },
    "locked":true, 
    "hidden":true
}
```