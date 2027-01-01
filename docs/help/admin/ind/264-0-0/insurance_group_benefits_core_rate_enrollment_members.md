---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a551ca68522ddd322c919f85b5fa22a6e23b021dc2c3a3a33f7b359edcfa03
title: Rate Enrollment Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_rate_enrollment_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d093e86a746f673e5eb90316d8fcc6aee60c565ab930852dbac2f682e2cfea
description: Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.
products:
  - Insurance
release: "264"
---
# Rate Enrollment Members

Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- The enrollment census contains the members you want to rate.
- The member plan configurations are complete.

1. Open the enrollment census.
2. To rate all members, select **Rate**.
3. To rate only some members, select the members, and then select **Rate Selected**.
4. Wait for the rating process to complete.
5. Review the completion notification.
6. Review the updated member pricing.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., after Implants is added to Anita's configuration, rating calculates a cost of $81 for the coverage.