---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eec12158dcdbedf3fde4a68caffe1300a313375e1fa77297d278c0d13c7e4167
title: Design Territories with Shared Boundaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_spm_tp_overlappingboundaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spm_tp_overlappingboundaries.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 752d95ad55fb63683d23ad117d026ed8b995dcd40adc8827de5d89886d191e0b
description: Refine your territory design in densely populated areas by allowing a single boundary, such as a postal code, to be assigned to multiple sales areas. This new capability is supported only for live data alignments and gives you more customization when modeling complex geographic territories like New York City or London. Units, however, can still only be assigned to a single area. Utilize area-level assignment rules to ensure units are correctly mapped when areas overlap.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Design Territories with Shared Boundaries

Refine your territory design in densely populated areas by allowing a single boundary, such as a postal code, to be assigned to multiple sales areas. This new capability is supported only for live data alignments and gives you more customization when modeling complex geographic territories like New York City or London. Units, however, can still only be assigned to a single area. Utilize area-level assignment rules to ensure units are correctly mapped when areas overlap.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions with Web Services API enabled.

**How:** Admins and users can enable overlapping boundaries through several methods in the boundary legend. To use the new Assign to Multiple Areas action, select boundaries, choose the action, select multiple areas from the picklist, then select Preview and Confirm your changes. Alternatively, you can inline edit the assignment field in the boundary legend by selecting multiple areas from the list of area names.

![multi alignment screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_sp_overlapping_1.jpg)

![multi alignment 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_sp_overlapping2.jpg)

To modify overlapping areas independently or to enable optimization (which is disabled when overlapping boundaries are in focus), use the Set Focus action to temporarily remove overlapping areas from the map. Boundaries that overlap are denoted by a hexagonal "honeycomb" pattern on the map and in the boundary legend.

![non assignment honey comb](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_sp_overlapping_3.jpg)