---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f871a75040bcbb6be9bcda68b3f12450011277940416a20769f2611535a786
title: Work Capacity Availability Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_capacity_availability_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_availability_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcd4cfeee194bb057369acdb669e688bc3ca420f18f95a4aa27402d6f93374fe
description: Work Capacity Availabilities have the following fields.
products:
  - Field Service
release: "264"
---
# Work Capacity Availability Fields

Work Capacity Availabilities have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Available Capacity (in hours) | The number of available capacity in hours in the time frame the user defined for a service territory. |
| Available Capacity (in minutes) | The number of available capacity in minutes in the time frame the user defined for a service territory. |
| End Date | The end date of the total available capacity. |
| Service Territory | The ID of the service territory of the work capacity availability calculation. |
| Start Date | The start date of the total available capacity. |
| Time Period | The time period the user selected when creating the work capacity limit. |

#### See Also

- [Manage Work Capacity in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_workcapacitylimits.htm&language=en_US)