---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54842cb2932260d2c5f13e5d831eb2b5eb1d2116d2edeb289c251e8456c556ff
title: Group Memberships and Households in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_memberships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_memberships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c739fbca16f410132651e2a4d79c576b20f2868aeba29c5bf71b5472e59cbbf
description: Set up standard objects and guided flows to create and define groups of individuals, such as households. Then connect individuals and organizations to each other and track their relationships.
products:
  - Health
release: "264"
---
# Group Memberships and Households in Health Cloud

Set up standard objects and guided flows to create and define groups of individuals, such as households. Then connect individuals and organizations to each other and track their relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Starting in Summer ‘23, enable Group Membership Settings to visualize a patient’s multiple relationships in an updated Household data model. You can use standard Salesforce objects to record the groups and households that a patient is a member of, the different accounts and contacts they’re related to, and their roles in each of these relationships.

Then you can use the pre-configured patient relationship template in Actionable Relationship Center (ARC) to create a graph that shows a patient’s relationships to households, care plans, and other accounts. In the updated data model:

- To relate two business accounts, use Account Account Relationship records
- To relate two contacts or two person accounts, use Contact Contact Relationship records
- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note When you create a Contact Contact Relationship record, create the Related Inverse Record manually.
- To define the roles of two people in a relationship, use Party Role Relationship records

#### See Also

- [_Salesforce Help_: Group Membership and Households](https://help.salesforce.com/s/articleView?id=ind.group_membership.htm&type=5&language=en_US)