---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52e804d24b9e0575128194593e992da299dac7a17b6df73bfe770fb1d51a424e
title: Configure Periodic Full Refresh Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_periodic_full_refresh_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_periodic_full_refresh_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964fad0673725a877447e7347ce5121946bd5bc882674721edb2c3f5908d47c8
description: The periodic full refresh schedule for a Salesforce CRM connector data stream is determined by a number of variables, including a full refresh interval that you can configure to determine when the full refresh is triggered.
products:
  - Data 360
release: "264"
---
# Configure Periodic Full Refresh Schedule

The periodic full refresh schedule for a Salesforce CRM connector data stream is determined by a number of variables, including a full refresh interval that you can configure to determine when the full refresh is triggered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

The full refresh schedule is based on a number of variables:

- The date and time of the most recent full refresh.

- A full refresh configurable interval. By default, this interval is disabled (set as None), but you can configure its value during a bundle data stream setup, or for an existing data stream.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note For existing data streams of developer edition orgs, the periodic full refresh is now disabled by default to save costs where the refresh is not required. To customize the full refresh time, configure the value of the periodic full refresh interval.

- The number of days to reach Friday at 11 PM (server time).

- A random 0.5-1 hour addition.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Suppose a full refresh occurred on December 4th, and the full refresh interval is set to 10 days. The next routine full refresh occurs on December 20, based on this calculation.

- Last full recent refresh: December 4th (Wednesday)

- Plus 10 days: December 14th (Saturday)

- Plus 6 days until Friday: December 20th (Friday)

- Plus random 0.5-1 hour

**Full Refreh Schedule**

![Full Refresh Schedule Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Full_Refresh_Interval_Doc_image_L_\(3\).png)

#### See Also

- [_Salesforce Help_: Configure Full Refresh Interval](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_full_refresh_interval.htm&release=264.0.0&type=5 "The periodic full refresh schedule for a Salesforce CRM connector data stream is determined by a number of variables, including a full refresh interval that you can configure to determine when the full refresh is triggered. By default, the full refresh configurable interval is disabled (set as None). You can configure its value during a bundle or multi-object data stream deployment or for an existing data stream.")