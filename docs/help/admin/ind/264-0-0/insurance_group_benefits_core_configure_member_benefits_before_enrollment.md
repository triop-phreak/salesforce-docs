---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b549d3ef4a562629436759eb0fb0575420917da2e82bcc087cc9e4ea18f3859a
title: Configure Member Benefits Before Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_configure_member_benefits_before_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_member_benefits_before_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 805a563d983a56058e236060336818af57cdfb8bf7e99b260271648764a8b1ee
description: Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.
products:
  - Insurance
release: "264"
---
# Configure Member Benefits Before Enrollment

Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- The enrollment census contains the members whose benefits you want to add or update.
- The members' group class and existing plan configurations are available.

The enrollment census contains the quoted member configuration. Before policies are created, review that configuration and make any additional member-level changes that belong in enrollment.

1. Open the enrollment census.
2. Select a member whose benefits you want to add or update.
3. Select **Configure Plans** to open the member's plan configuration.
4. Review the plans and coverages carried forward from the quote.
5. Add a required plan or coverage.
6. Update the required attributes.
7. Select **Save**.
8. Review the member's final configuration.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., Anita's Extended Care coverage and $100 Out Patient deductible carry forward from the quote. Before enrollment, Implants is added to Anita's configuration. Her final enrollment configuration therefore includes the member-specific coverage from quoting plus the additional Implants coverage selected during enrollment.