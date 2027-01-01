---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3c0f0d68f4551b1da1ebb1c243555d5e76dff35e4c5e0ac41626b5fe639ca3
title: How Are Field Service Permission Sets Updated?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_auto_update_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_auto_update_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5eb80b8177a9aae06461979d9c465f9935e07bb496c2b3d03f8c6a1be9888d4
description: Permission sets provided by the Field Service managed package are automatically updated at the beginning of each major release.
products:
  - Field Service
release: "264"
---
# How Are Field Service Permission Sets Updated?

Permission sets provided by the Field Service managed package are automatically updated at the beginning of each major release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The managed package has three major releases each year that follows the Salesforce release cadence within 72 hours: Winter, Spring, and Summer.

Because new versions require new permissions, the permission sets provided by the managed package must be updated to include any new required permissions. All managed package-provided permission sets are updated when a user launches one of the following pages:

- Classic Dispatch Console (vf001\_ServiceExpert)
- Book Appointment Chatter action (AppointmentBookingVf and AppointmentBookingCommunitiesVf)
- Candidates Chatter action (GetCandidates)
- Emergency Chatter action (EmergencyWizard)

During this update process, any minimum permissions that were removed from the permission set are readded. Permissions added by an admin aren’t removed.

Permission set auto-update is only triggered one time after every managed package upgrade.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Avoid altering the default Salesforce Field Service permission sets within the managed package, as new package versions override any changes. Instead, create additional permission sets to customize permissions for specific users. If you must revoke a permission from the standard set for specific users, create a permission set group containing the Field Service standard permission sets, your custom permission sets, and a muting permission set.

To check if a permission set is current, from the App Launcher, find and open the **Field Service Admin** app. Click **Field Service Settings** | **Getting Started** | **Permission Sets**. Each permission set tile includes a message indicating that it’s current. If it doesn’t, click **Update Permissions** on the tile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Auto-update of permission sets is logged on the behalf of the user who triggered the update, even if the user doesn’t have permission to update permission sets. To turn off this process, ask Salesforce to disable the _Auto Update of Field Service Permission Sets_ feature. To update permissions for Apex Class, Record Types, and Tabs Visibility, you must be an admin or have ModifyAllData or ModifyMetadata permissions.