---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cea3f4a25b592758f6c67e10f8e44324f3a1bed0cfe1015421cb86fd7d53f6f
title: Create a Client or Prospect with the Individual Builder (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_client_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_client_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8320c6cdaae3f3253c981e019506b16432a79a94c8a7685b528e6dcc00fee16
description: When your implementation uses the person model, use the Create Individual builder to add clients or prospects, and optionally add them to a relationship group.
products:
  - Financial Services
release: "264"
---
# Create a Client or Prospect with the Individual Builder (Managed Package)

When your implementation uses the person model, use the Create Individual builder to add clients or prospects, and optionally add them to a relationship group.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Create Individual builder, complete this information about the client or prospect.

- Account details
- Contact details
- Relationship group details (optional)

1. Click **Home**.
2. In the Create Individual section, click **New**.
    
    ![Client profile builder component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_client_profile_builder.png)
3. For the account name, enter the client or prospect’s name.
4. Select a status.
    1. For a client, select **Active**.
    2. For a prospect, select **Prospect**.
    3. For a client that you’re onboarding, select **Onboarding**.
5. (Optional) Enter the remaining client or prospect details, and then click **Save & Next**.
6. (Optional) Enter the client or prospect’s contact details, and then click one of the following.
    1. To finish creating the client or prospect, click **Save**.
    2. To add the client or prospect to a relationship group, click **Save & Next**.
7. To designate this client or prospect as the primary household member, select **Primary Member**.
    
    Designating a primary member is not required, but a household can have only one primary member.
8. Select the member role that the client or prospect fills within the household.
    1. If the role is primary household member, select **Client**. You can select more than one role.
    2. If the role isn’t primary household member, select the member’s role relative to the primary household member’s role. For example, **Dependent** or **Spouse**.
9. If you want to roll up activities and information for the client or prospect, select **Primary Group**.
    
    Roll-up items are summarized at the household level for all members who have this household as their primary group. To add the member’s related business to the household, designate the household as the member’s primary group. As a member of the household, the related business’s activities and information are also summarized at the household level.
10. If you enabled this household as a primary group, select which activities and information to roll up when summarizing data at the household level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can select more than one item to roll up for the client.
11. Save your changes.

#### See Also

- [Create a Household from a Client Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_create_rel_group.htm&language=en_US)