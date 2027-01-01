---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25c562cb5d3826c4418353b99e04d4fd86f783a1fc381f22b4d3f353fb3491e
title: Guidelines for Enterprise Sales Management Permissions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_guidelines_for_enterprise_sales_management_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_guidelines_for_enterprise_sales_management_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 441a9f547ceb96aaf2a8aa13369f58aafb237b803011e4c732f08bad79c4a44d
description: Review the tips and guidelines for Enterprise Sales Management permissions.
products:
  - Communications
release: "264"
---
# Guidelines for Enterprise Sales Management Permissions (Managed Package)

Review the tips and guidelines for Enterprise Sales Management permissions.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

For the Enterprise Sales Management app to function properly for profiles other than the System Admin profile, assign permissions for these classes and visual force page as needed to the profile.

 
| Issue for Profiles Other Than the System Admin Profile | Troubleshoot Action |
| --- | --- |
| Issue with the Configure Quote page loading | Assign permissions required to access the `FetchUserDetails` Apex class, and the `Session page` Visualforce page to the profile. |
| Issue with submitting orders | Assign permissions required to access the `SummaryConfigController` Apex class to the profile. |
| Issue with uploading locations | Assign permissions required to access the `IntegrationProcedureResourceV1` Apex class to the profile. |

[Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)