---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f9a522c5c2a3b569e3e7ba117713df5158b89d9ec0ceeb7ff4924647505761
title: Provide Access to Asset Availability and Reliability Information in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_downtime_in_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_downtime_in_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 770da3e138d05b9d95a456a6789e9a7c60ee75124f26c2b2980da72a6ab54dfc
description: Let Experience Cloud site users view or record asset downtime details and view information on asset availability and reliability.
products:
  - Field Service
release: "264"
---
# Provide Access to Asset Availability and Reliability Information in Field Service

Let Experience Cloud site users view or record asset downtime details and view information on asset availability and reliability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click the Experience Cloud site user profile you want to provide with access.
3. Click **Edit**.
4. Under Administrative permissions, select **Field Service Standard**.
5. Under Standard Object Permissions, give read or read/write access to Assets. Save your changes.
6. Under Field-Level Security, click **View** next to Asset.
7. Click **Edit** and grant read access to the Availability and Reliability fields. Click Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Access to asset downtime related list is not available for guest users.

#### See Also

- [Track Asset Availability and Reliability in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_track_availability_and_reliability.htm&release=264.0.0&type=5 "Obtain availability and reliability statistics to measure asset performance, efficiency, and depreciation.")