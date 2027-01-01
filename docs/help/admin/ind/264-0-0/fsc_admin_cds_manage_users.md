---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7068403ce34357d74bfeba7cf23fbc6a16aed9d097d2c0a3f4b7fc41211f31b
title: Manage Users in Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_manage_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 387e46784a7f1710126837d4ba1df82076c19093faf9572329f13b707ba3aae7
description: Assign the Compliant Data Sharing permissions and object access to users depending on their needs. After a user is assigned a participant role for a record or as a member of a participant group, they can’t be deactivated. Delete all associated junction objects and remove them from all participant groups before deactivating them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Users in Compliant Data Sharing

Assign the Compliant Data Sharing permissions and object access to users depending on their needs. After a user is assigned a participant role for a record or as a member of a participant group, they can’t be deactivated. Delete all associated junction objects and remove them from all participant groups before deactivating them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

- **[Create Permission Sets for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_cds_permsets.htm&release=264.0.0&type=5)**  
    Create a permission set for users who configure Financial Services Cloud and Compliant Data Sharing and another permission set for Compliant Data Sharing users.
- **[Assign Permissions to Users for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_assign_perms.htm&release=264.0.0&type=5)**  
    To let users configure and use the Compliant Data Sharing feature, assign them appropriate permission.
- **[Grant User Access to Objects and Participant Objects and Fields in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_grant_access_to_objects.htm&release=264.0.0&type=5)**  
    To create and edit participant records, users need access to the parent objects and to the participant object’s Active field.
- **[Remove Access to Data Granted through Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_deactivate_user.htm&release=264.0.0&type=5)**  
    A user with object participant or participant group member records can’t be deactivated until their associated records have been deleted. If you attempt to deactivate the user before deleting these records, you see an error message linking to one of the records that must be deleted.
- **[Deactivate a User and Retain Inactive Participant Records](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_deactivate_user_retain_records.htm&release=264.0.0&type=5)**  
    Save time when you deactivate Salesforce users who have Compliant Data Sharing records without first deleting the user's associated participant or participant group member records. The setting allows you to retain the users inactive participant and participant group records.