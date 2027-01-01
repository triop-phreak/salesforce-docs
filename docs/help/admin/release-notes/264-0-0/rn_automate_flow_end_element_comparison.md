---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 506d8873d11b7c0176b38205aa784237beffa197c02779449a6b550fe5d0a0a8
title: Track Changes to End Element Connections in Flow Version Comparison and in Edit History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_end_element_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_end_element_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b56834c66c1e18cbad0b8de473b34272720a4730359f835a6f6b9d98254ef60
description: Catch changes to which element connects to an End element in an Auto-Layout flow. When someone changes the last element before the End element, Flow Version Comparison and Edit History show the change. Previously, these changes didn't appear in Flow Version Comparison or Edit History. The changes are recorded in the element that was previously connected to the End element and in the element that now connects to it. End elements don't get their own rows because they don't have related configurations to compare.
products:
  - Cross Cloud
release: "264"
---
# Track Changes to End Element Connections in Flow Version Comparison and in Edit History

Catch changes to which element connects to an End element in an Auto-Layout flow. When someone changes the last element before the End element, Flow Version Comparison and Edit History show the change. Previously, these changes didn't appear in Flow Version Comparison or Edit History. The changes are recorded in the element that was previously connected to the End element and in the element that now connects to it. End elements don't get their own rows because they don't have related configurations to compare.

**Where:** This change applies to Auto-Layout flows in Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available starting November 9, 2026.

**How:** To compare versions, in the Flows list view, click the flow's actions, and select **Compare Versions**. Select the two versions that you want to compare, and then click **Compare Versions**. To find a change to what connects to an End element, open an element with a change type of Changed Connector. The change appears in the Changed Element Connections section.

This element no longer connects to an End element.

![An element is no longer connected to an End element. The End element is crossed out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_end_in_fvc_disconnected.png)

This element now connects to an End element.

![A new element is connected to the End element. The End element says (Added).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/end_in_fvc_connected.png)

To find the same changes in Edit History, open a flow and click the clock icon button.

If you compare a version from before 264 with a later version, groups that are newly present don't show as Added.

#### See Also

- [_Salesforce Help_: Compare Flow Versions to Track Changes](https://help.salesforce.com/s/articleView?id=platform.automate_flow_manage_compare_versions.htm&type=5&language=en_US)