---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e3b63b4ea784206b2964862e2521f57e49af8a4dfc333fb61565e8501165e0
title: Compare Screen Flow Versions to Track Changes More Efficiently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mgmt_compare_screen_flow_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mgmt_compare_screen_flow_versions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f2c55aea8663f6a64c1393f48648d4ae060eeae0adfd9cabb5c1066fc6d5646
description: Use the Compare Versions feature to automatically track what’s changed between any two versions of a screen flow. View changes to screen flow elements, resources, fields, properties, components, and styles between flow versions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Compare Screen Flow Versions to Track Changes More Efficiently

Use the Compare Versions feature to automatically track what’s changed between any two versions of a screen flow. View changes to screen flow elements, resources, fields, properties, components, and styles between flow versions.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** From the Automation app for a screen flow, click the actions dropdown in the Flows list view, the flow’s details page, or versions page, and click **Compare Versions**. Or, from Flow Builder, click the versions dropdown and then click **Compare Versions**. This option is available only if the screen flow has two or more versions.

Select the screen flow versions to compare, and then click **Compare Versions**. You can change either flow version to compare. The comparison results show changes made to elements, resources, and flow properties for the selected screen flow versions. You can select to either view only changes or show all the elements in the flow regardless of the change status. To show all items, deselect **Show Only Changed Items**.

![Screen flow version comparison changes window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_screen_version_comparison.png)

For more information about changes to an element, resource, or field click **View Details**. Review detailed changes to screen components, fields, flow properties, and component styles.

![Screen component version comparison changes view details page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_screen_version_comparison_results.png)

Share the flow version comparison results by using a direct link. Recipients can open the page with the flow versions preselected and the results displayed. If they change the flow versions and run the comparison again, a new link gets generated.

#### See Also

- [_Salesforce Help_: Compare Flow Versions to Track Changes](https://help.salesforce.com/s/articleView?id=platform.automate_flow_manage_compare_versions.htm&type=5&language=en_US)