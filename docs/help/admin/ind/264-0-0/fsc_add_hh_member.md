---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9602e635371f57f7257b4ff48ea3016a475d8441856d1765aae79aa14de3b687
title: Add Household Members and Relationships (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_hh_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_hh_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 243c3fda7fad6a8bbeb76ecb057300c1fc9c1c0a67f3c1fbc16fbfb2a0f6d230
description: Add members to a household, and relate businesses, trusts, and other people to the household members. Define how to summarize the members’ activity and financials at the household level.
products:
  - Financial Services
release: "264"
---
# Add Household Members and Relationships (Managed Package)

Add members to a household, and relate businesses, trusts, and other people to the household members. Define how to summarize the members’ activity and financials at the household level.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you can’t add a client to more than one household, ask your Salesforce admin to enable the multiple relationship groups custom setting.

Do one of the following.

- [Create a Household from the Account Tab (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_create_hh.htm&release=264.0.0&type=5 "Use households to track groups of clients, businesses, and trusts who have a direct relationship with one another and shared financials. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.")
- [Create a Household from a Client Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_create_rel_group.htm&release=264.0.0&type=5 "Capture the full richness of a client’s relationships by adding multiple households. If you can’t add a client to more than one household, ask your Salesforce admin to enable the multiple relationship groups custom setting. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.")

## Add Members to a Household

Get a full picture of the client’s household by adding members.

1. In Create Relationship Group for Member Name, enter a client’s name, or click **\+ New Contact**.
    
    ![create relationship group dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_group_builder.png)
    
    For a new contact, do the following.
    
    1. Select the **Individual** or **Person Account** record type, and click **Next**.
    2. Enter the contact’s last name and other information.
    3. Save the information.
2. Select the member’s role.
    1. If the member is the primary household member, select **Client**. You can select more than one role for each member.
    2. If the member is not the primary household member, select the member’s role relative to the primary household member’s role, such as **Dependent** or **Spouse**.
3. If you want to roll up activities and objects for this member, select **Primary Group**.
    
    Rollup items are summarized at the household level for all members who have this household as their primary group. Designating a household as a primary group for a member enables you to add the member’s related businesses and trusts to the household. As a member of the household, the related business or trust’s activities and objects are summarized at the household level.
4. If you enabled this household as a primary group for the member, select which activities and objects, such as financial accounts or financial goals, to roll up when summarizing data at the household level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can select more than one item for each member.
5. To designate this person as the primary household member, select **Primary Member**.
    
    Designating a primary member is not required, but a household can have only one primary member.
6. To add another member to the household, click **\+ Add Row**, and enter the required information.

## Relate a Member’s Business or Trust to Their Household

Capture a client’s related financial interests by adding details for their businesses and trusts.

1. In the section Do the Members Have Relationships With Other Accounts?, under Related Member, select a household member.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note
    
    - To relate businesses or trusts to the member, this household must be the member’s primary household. Related business and trust activities and objects can be summarized at the household level.
    - You can add a business or trust to a member in only one primary group.
2. Under Member Role, select the role that describes how the member is associated with the related business or trust.
3. Under Account Name, select a member’s related business or trust or click **+ New Account** and enter the details for the business or trust.
4. Enable Add to Group to roll up the business’s or trust’s activities and objects to the household.
5. To relate another business or trust to the household, click **\+ Add Row**, and complete the information.

## Relate a Member to Another Person

Capture a client’s full relationship network by adding people related to the client.

1. In the section Do the Members Have Relationships with Other People?, under Related Member, select a household member.
2. Under Member Role, select the related role that describes how the contact is associated with the related member.
3. Under Contact Name, select the member’s related contact or click **+ New Contact** and enter the contact’s details.
4. To relate another person to a household member, click **\+ Add Row**, and complete the information.