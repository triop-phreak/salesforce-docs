---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280ff215d35e22839589e843b62466a8d94519664b24181a90122f1e7d07732d
title: Prepare Your Production Environment (Vlocity Industries Managed Packages and Custom Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_phase3_step1_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase3_step1_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc9081e4272592de7aea77e1945e0224d23bfe31ccd92dd85ad479133537d7b2
description: Prepare your production environment, enable required licenses, and then enable the Omnistudio Metadata setting.
products:
  - Omnistudio
release: "264"
---
# Prepare Your Production Environment (Vlocity Industries Managed Packages and Custom Data Model)

Prepare your production environment, enable required licenses, and then enable the Omnistudio Metadata setting.

1. Upgrade your sandboxes: For a smooth migration and to avoid any version related issues, upgrade your development and testing sandboxes to the latest Vlocity Industries managed package (CME, INS, PS) version Winter ‘26 or later.
    
    See Omnistudio managed package versions:
    
    - [Omnistudio Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&language=en_US&type=5)
    - [Omnistudio Managed Package Releases](https://help.salesforce.com/s/articleView?id=xcloud.000394906&language=en_US&type=5)
    
    See Salesforce Industries Cloud versions:
    
    - [Industries Communications, Media and Energy Major Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US&type=5)
    - [Insurance Release Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_release_summary.htm&language=en_US&type=5)
    - [Omnistudio for Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_setupandmaintain_psc.htm&language=en_US&type=5)
2. Provision the Omnistudio license and assign permission set licenses: In your production environment, provision the Omnistudio license to make the Omnistudio standard objects available in the org. Then, assign Omnistudio permission set licenses to grant users access to the objects. See [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&language=en_US&type=5).
3. Enable Metadata API: In your production environment, enable the **Omnistudio Metadata** setting. See [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US&type=5) and [Troubleshooting Errors After Enabling Omnistudio Metadata](https://help.salesforce.com/s/articleView?id=xcloud.os_metadata_setting_troubleshooting.htm&language=en_US&type=5).