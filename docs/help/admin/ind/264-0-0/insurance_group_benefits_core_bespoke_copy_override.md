---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34657cb92f8cf2250b82056d0c9f26da286681b4628f2c499e0f42a2e2014594
title: Copy a Member's Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_copy_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_copy_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 423612f36c0b67fdcfb63baf1c18e5f053e33fee4cc17a527658c248cbad2865
description: When two members need the same member-specific configuration, copy the existing override instead of entering the same values again. The copied configuration applies to the target member and doesn't change the source member.
products:
  - Insurance
release: "264"
---
# Copy a Member's Configuration

When two members need the same member-specific configuration, copy the existing override instead of entering the same values again. The copied configuration applies to the target member and doesn't change the source member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The source member has an existing override.
- The target member supports the configuration you want to copy.

1. Open the applicable group insurance quote.
2. Open Group Quoting LWC.
3. Find the root product and expand the applicable group class.
4. From the Group Census Classification Summary row's action menu, select **Override Member Plan Configuration**.
5. On the Override Enabled tab, find the member who needs the configuration.
6. Open the member's action menu and select **Copy Override from Member**.
7. Select the member whose configuration you want to copy.
8. Review the copied configuration.
9. Select **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

At Globex Inc., Rajesh has an Extended Care deductible of $0. Priya needs the same configuration. Select Copy Override from Member for Priya and choose Rajesh as the source member. Priya receives the copied configuration, while Rajesh's configuration remains unchanged.