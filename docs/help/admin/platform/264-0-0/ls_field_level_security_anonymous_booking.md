---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0908c9cf0f51f0089d9207afaae4104b0fab68d9c6b71d15cc59526f54e92930
title: Grant Users Edit Access to the Anonymous Booking Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_field_level_security_anonymous_booking.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_field_level_security_anonymous_booking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668ffd0d8e80766b25748392104bc215f0e1c02406dedaf3e949c0709e6a4d1b
description: Before you enable automatic service resource assignment, give users edit access to the Anonymous Booking field on the Service Appointment object.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Grant Users Edit Access to the Anonymous Booking Field

Before you enable automatic service resource assignment, give users edit access to the Anonymous Booking field on the Service Appointment object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Service Appointment, and then select **Service Appointment**.
3. Click **Fields & Relationships**, and select **Anonymous Booking**.
4. Click **Set Field-Level Security**.
5. Select **Visible** for all user profiles that schedule appointments
6. Save your changes.