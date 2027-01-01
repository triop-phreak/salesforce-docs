---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9311bc07bdee5026c4fe271e45fb2fc8e6066e7af11d44d98cddefc04cb51a
title: Grant Access to Record Association Builder Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assoc_engine_grant_access_to_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assoc_engine_grant_access_to_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4992ba2482ebb067b5c274356e4dc2300b1ec337f4881b4fd7f928552e2f1bc
description: To create and edit branch unit related records, Record Association Builder users need access to branch management objects.
products:
  - Financial Services
release: "264"
---
# Grant Access to Record Association Builder Objects

To create and edit branch unit related records, Record Association Builder users need access to branch management objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To use Record Association Builder, a user needs access to branch management objects, including Banker, Branch Unit, Branch Unit Business Member, and Branch Unit Related Record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Branch Association Settings has been retired. We recommend using Record Association Builder because it offers the same record linking capability plus the flexibility to use custom objects and customized association logic.

To validate or grant a user’s access levels for these objects:

1. From Setup, enter Profiles in Quick Find, then select **Profiles**.
2. Click the **Edit** link next to the profile you want to change.
3. Click **Object Settings**.
4. Click **Branch Units**. Validate that this profile has Read, Create, Edit, and Delete permissions to the Branch Unit object. If not, grant those permissions and click **Save**.
5. Repeat this step for **Bankers, Branch Unit Business Members,** and **Branch Unit Related Records**.
6. Repeat steps 2 through 5 for any other user profiles that you want to change.

#### See Also

- [_Salesforce Help_: Edit Object Permissions in Profiles](https://help.salesforce.com/articleView?id=perm_sets_object_perms_edit.htm&language=en_US)