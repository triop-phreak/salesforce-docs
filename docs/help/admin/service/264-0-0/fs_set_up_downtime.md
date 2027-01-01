---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32e681b38ab723c8e3808622c2d3ae53d23f8b2bf16831af4321ddcf8235043e
title: Set Up Field Service Asset Availability and Reliability Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_downtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_downtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f97f595d019124b5a97d236b6a0483f7f442bf7a3205452292bacace437ed7e
description: Get information on asset availability and reliability by recording details of asset downtime in Field Service.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Asset Availability and Reliability Reporting

Get information on asset availability and reliability by recording details of asset downtime in Field Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click the profile you want to provide with access.
3. Click **Edit**.
4. Under Administrative permissions, select **Field Service Standard**.
5. Under Standard Object Permissions, give read or read/write access to **Assets**. Save your changes.
6. Under Field-Level Security, click **View** next to Asset.
7. Click **Edit** and grant:
    1. read access to the Availability, Reliability, Cumulative Downtime, and Cumulative Unplanned Downtime fields.
    2. read/write access to the Average Uptime Per Day, Uptime Record End Date, and Uptime Record Start Date fields.
8. Save your changes.
9. Add the Average Uptime Per Day, Uptime Record End Date, and Uptime Record Start Date fields to the Asset page layout. Also add your choice of Availability, Reliability, Cumulative Downtime, and Cumulative Unplanned Downtime fields.

#### See Also

- [Track Asset Availability and Reliability in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_track_availability_and_reliability.htm&release=264.0.0&type=5 "Obtain availability and reliability statistics to measure asset performance, efficiency, and depreciation.")