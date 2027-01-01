---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db470c28cbcf3a089b38bf132ed8bcb0cba9af20b2768c6c299d460b7e196a7c
title: Considerations and Limitations for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a3b52f5458a19247a7c11812a3196cbfd77654ad457a9051131d87df209e52e
description: Here are some things to keep in mind when you implement Compliant Data Sharing (CDS).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Compliant Data Sharing

Here are some things to keep in mind when you implement Compliant Data Sharing (CDS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

## General

A maximum of 10 participant roles can be active for each parent object.

A maximum of 100 record participants can be added to each parent record. For example, only 100 account participants can be added to an account record.

A maximum of 100 participant groups can be added to each parent record, regardless of the number of participants in each group. For example, create two participant groups with 150 participants in each group. Then share one account record to the two participant groups. This sharing counts as two account participants.

A maximum of 50 million participant records can be added for each participant object.

A user can’t be deactivated if they’re a record participant or if they're a member of a participant group. Delete a user’s participant records and participant group member records before deactivating.

A maximum of 10 participant roles can be active for each object enabled for Compliant Data Sharing.

You can create up to 5 levels of participant groups.

If a user is a member of more than one participant group on the same record, the user is granted the most open level of access to the record.

You can send mass email to a maximum of 5,000 external email addresses per day per licensed Salesforce org based on Greenwich Mean Time (GMT).

Custom report types aren’t supported with custom objects. So you're not able to create custom reports for Custom Object Participants.

If you change the participant role access for several participant roles, we recommend allowing the operation to complete for each participant role before moving to the next one.

The default Participant Record Limit is 50 million, and 20 million for the Scratch Org Feature.

When a user is added as a participant to a record, then updated to record owner, and then removed as owner, the user no longer has access to the record. To grant the user access to the record, deactivate and then reactivate the user's participant record.

Compliant Data Sharing adds to the role hierarchy. For standard objects such as opportunities, enabling Compliant Data Sharing can't block or deny access granted by the **Grant Access Using Hierarchies** setting.

## Share Tables

The Compliant Data Sharing feature creates and updates object sharing table entries based on a user’s assigned participant role and the access level for that role. The sharing table entries created by this feature have a new sharing reason called Compliant Data Sharing.

Enforcement of account and opportunity data access for other features like reports and list views are unaffected by Compliant Data Sharing. All other data sharing features continue to work as usual.

If there are multiple share table entries for the same user, the one with the least restrictive access level is enforced.

Share table entries are created only if the participant role access level is less restrictive than the org-wide sharing default for the object. If the org-wide default changes to a less restrictive level than the participant role’s level, the participant’s corresponding share table entries are automatically deleted.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_important.png)

Important Compliant Data Sharing adds to other sharing settings, including role hierarchy access . It grants access to participants but can't remove or deny access that they already have through another sharing feature . For standard objects, such as opportunities, the **Grant Access Using Hierarchies** setting is always on and can't be turned off, so users above record owners in the role hierarchy retain access even after you turn on Compliant Data Sharing . To restrict records so that only explicitly assigned participants can access them, use an object that supports more granular, participant-based access, such as financial deals.

## Security

- A user who has a participant role assigned for a record or who belongs to a participant group can't be deactivated. Delete their participant records and remove them from all participant groups before deactivating them.
- You can't delete or deactivate a participant role that has existing account participant or opportunity participant records. Delete the participant records first.
- To deactivate a participant role, deselect Active.
- When the default access level is changed for a role, it triggers updates to share table entries for all records that are assigned to that role. The update process can take some time to complete. When the update completes, a notification email is sent and an entry is added to the Setup Audit Trail describing the changes.
- Grant access using hierarchies isn't supported for participant groups.

#### See Also

- [_Developer Documentation_: Sharing Rows](https://developer.salesforce.com/docs/atlas.en-us.salesforce_record_access_under_the_hood.meta/salesforce_record_access_under_the_hood/uth_entity.htm)
- [Email Allocations per Edition](https://help.salesforce.com/s/articleView?id=sales.allocations_email_general.htm&type=5&language=en_US)
- [Email a Group](https://help.salesforce.com/s/articleView?id=sales.email_mass_list_parent.htm&type=5&language=en_US)