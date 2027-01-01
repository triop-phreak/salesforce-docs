---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b44661addc91c8b5d7bf85a82744700f17e920c3734e5f824efd7c4c0cfdfab5
title: Supplier Engagement Considerations, Limitations, and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b1ece0a48ccb8d70615afdc45393b1aa19e19010aafb5fa55487d42073c081
description: Review these boundaries before you design your Supplier Engagement implementation.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Supplier Engagement Considerations, Limitations, and Limits

Review these boundaries before you design your Supplier Engagement implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

## Functional Boundaries

External portal users have Read and Edit access only on Supplier and Sustainability Scorecard records; they can't create or delete these records. A scorecard's status moves directly from New to Complete on submission; there's no built-in admin review step before the status updates.

## Operational Requirements

Use Salesforce Go to create the supplier portal site for the first time; the manual Supplier Preferences toggles don't create a site or enable Digital Experiences on their own. Add new Sustainability Scorecard fields to page layouts and to the wizard step configuration before suppliers rely on them. Test wizard customizations in Experience Builder preview before publishing, since changes apply to every supplier who uses that step.

## Supported Limits

No hard record-count limits (for example, maximum suppliers or scorecards) or concurrent-portal-user limits exist in the platform for this feature. Background scorecard-allocation and scorecard-association jobs retry up to a fixed internal retry count on failure; this is an operational detail, not a customer-facing limit, and isn't documented here.

For more information, see [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US), [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US), [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US), and [Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&language=en_US&type=5).