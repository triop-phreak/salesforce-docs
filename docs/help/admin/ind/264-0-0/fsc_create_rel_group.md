---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b3663c8d7ce69e7166f4807a375e48c90b5b84d6169fa7fcc85ffd9f2325917
title: Create a Household from a Client Profile (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_rel_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_rel_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccc5c4e7cf606b98f1aebad0f7b4b8d2645906c7f66dd48f1d527b9849a33d45
description: Capture the full richness of a client’s relationships by adding multiple households. If you can’t add a client to more than one household, ask your Salesforce admin to enable the multiple relationship groups custom setting. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.
products:
  - Financial Services
release: "264"
---
# Create a Household from a Client Profile (Managed Package)

Capture the full richness of a client’s relationships by adding multiple households. If you can’t add a client to more than one household, ask your Salesforce admin to enable the multiple relationship groups custom setting. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can’t delete a household or group or make it inactive.

1. From a client or business profile, click the **Relationships** tab.
2. Do one of the following.
    - In the Primary Group section, click **New**.
        
        If the client has a primary group, it appears as the section name. You can edit the primary group. A client can have only one primary group.
    - On the relationship map, click **\+ Add Group**.
    - In the Relationships Group section, click **New**.
3. For the account name, enter the household name (for example, Claire Johnson Household). Leave the other fields empty.
4. Click **Save & Next**.
5. To add other members and relationships, see [Add Household Members and Relationships (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_add_hh_member.htm&release=264.0.0&type=5 "Add members to a household, and relate businesses, trusts, and other people to the household members. Define how to summarize the members’ activity and financials at the household level.").

You can add members from the Relationships tab on the household profile or, if your instance uses the individual model, with the Create Individual builder.

#### See Also

- [Create a Client or Prospect with the Individual Builder](https://help.salesforce.com/s/articleView?id=ind.fsc_create_client_wizard.htm&language=en_US)
- [Add Household Members and Relationships](https://help.salesforce.com/s/articleView?id=ind.fsc_add_hh_member.htm&language=en_US)