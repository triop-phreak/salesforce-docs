---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91abc7fc32e726d92cd506c11e594b48a619491b02bb15a7eff127fe6cbca80e
title: Reset Qualifying Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reset_qualifying_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reset_qualifying_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e6b507b5dd49eff58275c3d79ad192163bcfd468ea5b5d37aaae223cbbd3e5b
description: The Reset Qualifying Points Data Processing Engine definition calculates and resets the qualifying points balance to zero for members based on the tier model.
products:
  - Loyalty Management
release: "264"
---
# Reset Qualifying Points

The Reset Qualifying Points Data Processing Engine definition calculates and resets the qualifying points balance to zero for members based on the tier model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

The definition calculates and resets the qualifying points balance to zero for active members in the specified program and tier group. It resets the points when the Qualifying Points Reset Date value matches or exceeds the reset date defined at the tier group level.

After the reset, the definition updates the Loyalty Member Currency records with the new zero balance and reset dates. It also creates transaction journals and loyalty ledger records to track the reset event.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you enter a future date for the Qualifying Points Reset Date variable, the definition uses the current date instead to prevent points from expiring prematurely.