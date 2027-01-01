---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc23e77eb249bed121bb567b37a790de5cc0dc0bf634eb7b3e045e5d6793168
title: Cultivate Partner Loyalty with Loyalty Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_loyaltymgmt_pointer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_loyaltymgmt_pointer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38cc75a13e01283901cc489fcdeb9a8b08e8156b59c63f2f8b3eaf723818ea5c
description: Build lasting relationships with partners by creating compelling loyalty programs. Amplify your growth targets by incentivizing desired behaviors with rewards. Automate the loyalty journey and gain comprehensive visibility into program performance.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Cultivate Partner Loyalty with Loyalty Programs

Build lasting relationships with partners by creating compelling loyalty programs. Amplify your growth targets by incentivizing desired behaviors with rewards. Automate the loyalty journey and gain comprehensive visibility into program performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Sales Cloud Enterprise Edition (or above) with PEM, Partner Community, and External Apps licenses.</td></tr></tbody></table>

Transform your partner relationships by using Loyalty Management. Create a loyalty program and design promotions relevant to your company's requirements using a simplified guided flow. Add partners as corporate members to your loyalty programs.

Create a tier group to define tiers and the associated tier model for member recognition. Within this tier group, create multiple tiers to categorize members based on their loyalty activities. As members engage more with the program, they’re recognized to higher tiers and get more exclusive benefits. Incentivize partners to participate with tailored rewards, including vouchers and static benefits.

Define a currency to measure and reward member engagement and purchases. Define either a qualifying or a non-qualifying currency. Qualifying currency is associated with a tier group and is used for member tier evaluation. Non-qualifying currency refers to the points that the member earns for redemption.

Automate loyalty processes and track members, points, tiers, and vouchers. See [Admin and Developer Resources with Loyalty Management.](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_limits_lite_ia_api.htm&language=en_US)

When you use Loyalty Management Lite provided with Partner Ecosystem Management, note these limitations:

- Issue up to 10,000 vouchers.

The count of issued vouchers is based on the number of records in the voucher object, without considering the status of each voucher.

- Create and process up to 10,000 events.

The count of events is based on the number of records in the transaction journal object. See [Feature Availability with Loyalty Management Licenses](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_license.htm&type=5&language=en_US)