---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c93f55c7089ce9ea1ef789ba2b90182ac534f4ae5641233e05b7df752f3045
title: Log Engagements More Accurately with Automated Healthcare Organization Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_execution_automated_hco_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_automated_hco_capture.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a182e442001d44fa1752bc96ccadf70042057a6c0de751f674057e1466beb46
description: Automatically capture and associate the healthcare organization (HCO) where a healthcare professional (HCP) interaction occurs to improve data integrity. When a field rep selects an HCP and a visit address, the app recommends the corresponding HCO based on contact point address matching. For locations with multiple affiliated organizations, users can select the correct department from a filtered dropdown. Child visits inherit these associations to maintain consistency across group engagements.
products:
  - Cross Cloud
release: "262"
---
# Log Engagements More Accurately with Automated Healthcare Organization Capture

Automatically capture and associate the healthcare organization (HCO) where a healthcare professional (HCP) interaction occurs to improve data integrity. When a field rep selects an HCP and a visit address, the app recommends the corresponding HCO based on contact point address matching. For locations with multiple affiliated organizations, users can select the correct department from a filtered dropdown. Child visits inherit these associations to maintain consistency across group engagements.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**Who:** Users need the Life Sciences Cloud Commercial Admin, Field Sales Rep, KAM, or MSL permission set.

**How:** In the Admin Console, go to Visit Administration and enable the **Associate the HCO based on the HCP visit address** feature. Field reps can then see the suggested HCO when logging a visit or select an alternative organization from the Associated Account field.