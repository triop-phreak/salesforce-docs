---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef4c00d81b6db0f05aef9d175db007d7f966f94ac3b711a2837d71b7132a4356
title: Quip Engagement Metric Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_template_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_template_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a3280743eff9e8fd76b572e3903528d3e5101c05920d1cf59c5bd3cfeaad430
description: Use Quip engagement metrics in Lightning reports to measure which users are interacting with documents associated with Salesforce records, and how those users are interacting with them.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Quip Engagement Metric Objects and Fields

Use Quip engagement metrics in Lightning reports to measure which users are interacting with documents associated with Salesforce records, and how those users are interacting with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Quip objects begin with Collaboration. Quip metric objects don’t have secondary objects.

## Collaboration Document Metrics

The Collaboration Document Metrics object captures the metrics for a Quip document.

 
| Field Name | Description |
| --- | --- |
| Commenter Count | The number of unique users who commented on the document on a given day |
| Document | The Quip document ID |
| Document Title | The Quip document title |
| Document URL | The Quip document URL |
| Editor Count | The number of unique users who edited the document on a given day |
| Last Updated Date | The date that the document was created, last edited, or last shared (shown in your local time zone in Salesforce reports) |
| Last Updated Date Only | The date that the document was created, last edited, or last shared in UTC |
| Metric Date | The date that the metric was gathered (shown in your local time zone in Salesforce reports) |
| Metric Date Only | The date that the metric was gathered in UTC |
| Site | The Quip site ID |
| Source Template | The source template ID |
| Source Template URL | The source template URL |
| Update Count | The number of edits made on the document on a given day |
| Viewer Count | The number of unique users who viewed the document on a given day |

## Collaboration Document Metric Records

The Collaboration Document Metric Records object represents the association between document metrics and a Salesforce record.

 
| Field Name | Description |
| --- | --- |
| Entity Type | The Salesforce object type |
| Metric Date | The date that the metric was gathered (shown in your local time zone in Salesforce reports) |
| Metric Date Only | The date that the metric was gathered in UTC |
| Parent Record ID | The Salesforce parent record name. Admins who configure report types in CRM Analytics can use this field as a join to include additional data in the report. |
| Quip Document Metric | The Quip Document Metric record ID |

## Collaboration Template Metrics

The Collaboration Template Metrics object captures the metrics for a Quip template document.

 
| Field Name | Description |
| --- | --- |
| Last Updated Date | The date that the template was created, last edited, or last shared (shown in your local time zone in Salesforce reports) |
| Last Updated Date Only | The date that the template was created, last edited, or last shared in UTC |
| Metric Date | The date that the metric was gathered (shown in your local time zone in Salesforce reports) |
| Metric Date Only | The date that the metric was gathered in UTC |
| Site | The Quip site ID |
| Template | The Quip template ID |
| Template Title | The Quip template title |
| Template URL | The Quip template URL |
| Total Document Count | The number of documents that were created from the template |

## Collaboration Template Metric Records

The Collaboration Template Metric Records object represents the association between template metrics and a Salesforce record.

 
| Field Name | Description |
| --- | --- |
| Entity Type | The Salesforce object type |
| Metric Date | The date that the metric was gathered (shown in your local time zone in Salesforce reports) |
| Metric Date Only | The date that the metric was gathered in UTC |
| Parent Record ID | The Salesforce parent record name. Admins who configure report types in CRM Analytics can use this field as a join to include additional data in the report. |
| Quip Template Metric | The Quip Template Metric record ID |

## Collaboration User Engagement Metrics

The Collaboration User Engagement Metrics object captures per-user engagement metrics for a Quip document, spreadsheet, or template.

 
| Field Name | Description |
| --- | --- |
| Comment Count | The number of comments that the user made on a given day |
| Edit Count | The number of edits that the user made on a given day. Any edits made over a 2-hour period are aggregated as one edit. A maximum of 12 edits per user per day are captured. |
| Metric Date | The date that the metric was gathered (shown in your local time zone in Salesforce reports) |
| Metric Date Only | The date that the metric was gathered in UTC |
| Quip User ID | The Quip user ID |
| SFDC User ID | The Salesforce user ID |
| Site ID | The Quip site ID |
| Source Template | The source template ID |
| Thread ID | The Quip document, spreadsheet, or template ID |
| Thread Title | The Quip document, spreadsheet, or template title |
| Thread Type | The type of Quip file: document, spreadsheet, or template |
| View Count | The number of documents that a user opens on a given day |

## Collaboration User Engagement Records (Retired)

The CollabUserEngmntRecordLinks object was retired for the Winter ’22 release. You can collect the same data by using CRM Analytics to link the Collaboration User Engagement Metric to the Collaboration Document Metric Record.

- **[Connect Quip User Engagement Metrics to Salesforce Records](https://help.salesforce.com/s/articleView?id=xcloud.quip_collaboration_user_engagement_metrics.htm&release=264.0.0&type=5)**  
    To associate Quip user engagement metrics with a Salesforce record, link the Collaboration User Engagement Metric object to the Collaboration Document Metric Record object.

#### See Also

- [Report on Quip Engagement with CRM Analytics](https://help.salesforce.com/s/articleView?id=xcloud.quip_enable_metrics_analytics.htm&release=264.0.0&type=5 "Get metrics on how your users engage with templates and documents embedded in Salesforce and connect them to other data sources in CRM Analytics.")