---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9d17383d80c1b45ae23c2c5aae64760e4647b0c41cacead6be986e182a97507
title: Behavior of Field Maps and Object Maps Maintenance in Winter '23 Release and Beyond
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_behaviour_in_winter_23_release_and_beyond.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_behaviour_in_winter_23_release_and_beyond.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04d92d35f6b5324377a7579f4d8585daf4e7293769136f2083ef291add83f973
description: Previously, installing or upgrading the CME package required manual maintenance of field and object maps after the process. This involved running specific jobs that could potentially erase customizations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Behavior of Field Maps and Object Maps Maintenance in Winter '23 Release and Beyond

Previously, installing or upgrading the CME package required manual maintenance of field and object maps after the process. This involved running specific jobs that could potentially erase customizations.

After install or upgrade, as part of post-installation steps, you had to manually run these jobs from the CMT Admin Console:

- Field Maps Maintenance - Removes existing CustomFieldMap\_\_c objects and restores the default mappings
- Object Maps Maintenance - Removes existing CustomObjectMap\_\_c objects and restores the default mappings.

Starting with Winter '23 release, automated Push Upgrade steps handle field and object maps during installation and upgrades. This eliminates the need for manual maintenance, reducing the risk of data loss. Remember that,

- If you've deleted any pre-built mapping before package upgrade, then the push Upgrade steps automatically recreates the mapping during package upgrade (given the mapping is still present in the upgrade package).
- If the default pre-built mapping changes in the upgrade package, the Push Upgrade step ignores the mapping in the upgrade package, as it conflicts with an existing mapping on the org.
- You can't opt out of these automated push upgrade steps for field maps and object maps.
- Manual maintenance jobs in the CMT Admin Console still have the same behavior of deleting existing mappings. Use caution when running them
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note If you are manually removing the pre-configured mappings after each Push upgrade, then modify the source field within the pre-configured mapping itself, instead of deleting it entirely. This change prevents the Push Upgrade from recreating the unwanted mapping. If you've customized the XLI/ServiceDate field, update the source field in the related pre-configured mapping to reflect this change, ensuring your custom settings are preserved after upgrades.