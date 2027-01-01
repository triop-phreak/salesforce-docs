---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fa84624dcda74a64ba00d07774f3b6d319e2b5ff6ba61712ad6289919b261f2
title: Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02ec50c4b4810a91ac1b8ac67db0b775438e250185cf6489cd57fd4fd8f184d
description: The Compliant Data Sharing feature lets admins and compliance managers configure advanced data sharing rules, so that they can improve compliance with regulations and company policies. They can control and monitor what data gets shared with whom, without writing complex code.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Compliant Data Sharing

The Compliant Data Sharing feature lets admins and compliance managers configure advanced data sharing rules, so that they can improve compliance with regulations and company policies. They can control and monitor what data gets shared with whom, without writing complex code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

Compliant Data Sharing uses a setup object and several junction objects.

Standard Objects:

- Account Participant: A junction object that stores a relationship between a user or participant group, a participant role, and an account record. Account participants for a record are shown in the Account Participants related list.
- Opportunity Participant: A junction object that stores a relationship between a user or participant group, a participant role, and an opportunity record. Opportunity participants for a record are shown in the Opportunity Participants related list.

Custom objects:

- Participant: Represents information about a participant in the context of a custom object record.
- Participant Role: A setup object that defines an available role for a parent object and an associated data access level.

![Simplified data mnodel diagram for Compliant Data Sharing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_cds_data_model.png)

- **[Control Who Sees What with Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_admin_overview.htm&release=264.0.0&type=5)**  
    Compliant Data Sharing is an addition that Salesforce offers for sharing data.
- **[Configure Your Org for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_cds.htm&release=264.0.0&type=5)**  
    Configure your org to get the most from the advanced data sharing capabilities of the Compliant Data Sharing feature.
- **[Manage Participant Roles in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_roles.htm&release=264.0.0&type=5)**  
    Compliant Data Sharing uses participant roles to define how users and participant groups relate to a record. Each participant role specifies the access level it grants to a record when assigned to a participant.
- **[Configure Page Layouts for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_configure_page_layouts.htm&release=264.0.0&type=5)**  
    Add related lists that display object participants to page layouts.
- **[Manage Users in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_users.htm&release=264.0.0&type=5)**  
    Assign the Compliant Data Sharing permissions and object access to users depending on their needs. After a user is assigned a participant role for a record or as a member of a participant group, they can’t be deactivated. Delete all associated junction objects and remove them from all participant groups before deactivating them.
- **[Manage Participant Groups in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_manage_participant_groups.htm&release=264.0.0&type=5)**  
    Compliant Data Sharing uses participant groups to define groups of users with the same role in their record interactions.
- **[Set Up an Object for Public and Private Sharing in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_set_up_an_object_for_public_private_sharing.htm&release=264.0.0&type=5)**  
    It gets a little tricky when you want to share most records for an object publicly but that object also has some records that are visible only to some users. For example, a Grantmaking Experience Cloud site can show most funding opportunities to all users but it also has some funding opportunities that are available only by invitation and not publicly visible.
- **[Work with Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_cds.htm&release=264.0.0&type=5)**  
    Administrators can enable Compliant Data Sharing for Account and Opportunity objects. Administrators and compliance managers then configure data sharing roles with associated access levels to adhere to compliance with regulations and company policies. An account or opportunity record owner shares a record with other relevant users.
- **[Considerations and Limitations for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_considerations.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind when you implement Compliant Data Sharing (CDS).

#### See Also

- [Create a Many-to-Many Relationship](https://help.salesforce.com/articleView?id=relationships_manytomany.htm&language=en_US)
- [Control Who Sees What](https://help.salesforce.com/articleView?id=security_data_access.htm&language=en_US)
- [Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries.htm&type=5&language=en_US)