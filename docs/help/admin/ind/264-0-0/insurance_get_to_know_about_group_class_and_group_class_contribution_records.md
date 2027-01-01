---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0476b2906a497010845dd3076168710872b14c0e238110561b5ef05e163caf9
title: Learn About Group Classes and Group Class Contributions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_to_know_about_group_class_and_group_class_contribution_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_about_group_class_and_group_class_contribution_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7022cb2f8b3100bf3e8629c845f4e79b7f347b659f404bac682f4a880fb3a54e
description: Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors. Group class contributions have details about the benefits provided by the employer for a group class.
products:
  - Insurance
release: "264"
---
# Learn About Group Classes and Group Class Contributions

Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors. Group class contributions have details about the benefits provided by the employer for a group class.

## Group Classes

To set up up a group class, users go to a Group Class page and click **New**.Each group class must have a name and account. To configure processes that validate whether a group class is active, use the **Effective Start Date** and **Effective End Date** fields in each group class record.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip Edit the Group Class search layout to move the Account field below the Name field. This makes it easier to differentiate the associated group classes for an account when you add new members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note You can't provide a value for the **Parent Group Class** field while adding or updating a group class even though the field is available on the group class entity. This is to avoid circular relationship between group classes.

![New Group Class window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/new_group_class.png)

## Group Class Contributions

After adding the group class for a given account, users go to a Group Class Contribution page and click **New**..

![New Group Class Contribution window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/group_class_contribution.png)

Each group class contribution must have a **Name** and a corresponding **Group Class**. To validate whether the group class contribution is active, use the **Effective Start Date** and **Effective End Date** fields in each group class contribution record.

For **Type**, specify whether the employer contribution is a percentage of the total premium or a fixed amount no matter what the total premium is. For **Amount**, enter the corresponding percentage or amount.

Specify **Member Type** as either Subscriber or Dependent.

Each group class must be linked to at least one of these fields: **Contract Group Plan**, **Group Benefit Product Category**, or **Product**.