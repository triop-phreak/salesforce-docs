---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e07fc54e4ed4bbdd3a5099c43085470a6817e47293831807a4bb22f994119130
title: Post Migration Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_uel_migr_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_uel_migr_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c8ab00a0e33848b6cc85369d5c0b2f43b5cb3faabab02e62a6313c7bda3fb52
description: "While validation is optional, we recommend completing these steps to ensure all features function as expected after the migration:"
products:
  - Service Cloud
release: "264"
---
# Post Migration Checks

While validation is optional, we recommend completing these steps to ensure all features function as expected after the migration:

1. **Enable User Access Policies:** From Setup, turn on User Access Policies to manage UEL entitlements.
2. **Verify License Assignment:** Check that your employee users now reflect the Standard user type and have the correct UEL license assigned.
3. **Update Field-Level Security:** Manually update field-level security for Case and Incident objects to ensure the new UEL users have appropriate access.
4. **Update Site Membership:** Make sure that the new Unified Employee profiles are added to the relevant Experience Cloud sites.
5. **Test Employee2 Linkage:** Confirm that the Employee2.User mandatory field is correctly populated for migrated users.
6. **Run manager provisioning:** We recommend running [manager provisioning](https://help.salesforce.com/s/articleView?id=service.hr_svc_enbl_mgr_pvsng.htm&language=en_US) once the migration is successful.