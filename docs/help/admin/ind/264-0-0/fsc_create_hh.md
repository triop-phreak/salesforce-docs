---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c03146735dc380ec6bc9fa9be7c30444e34136c98ebee2ad8dc82e264608fd8
title: Create a Household from the Account Tab (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_hh.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_hh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e4f21f525218d4e18b2432b2aeead145bd74258819a453e70d72221c33b9928
description: Use households to track groups of clients, businesses, and trusts who have a direct relationship with one another and shared financials. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.
products:
  - Financial Services
release: "264"
---
# Create a Household from the Account Tab (Managed Package)

Use households to track groups of clients, businesses, and trusts who have a direct relationship with one another and shared financials. A household is a type of relationship group. Your Salesforce admin can create other relationship group types to fit your business requirements.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can’t delete a household or group or make it inactive.

1. On the Accounts tab, click **New**.
2. Select **Household**.
3. In Account Name, enter the household name (for example, Claire Johnson Household). Leave the other fields empty because they are automatically calculated or don’t apply.
4. Save the information.
5. On the Relationships tab, do one of the following.
    - In the relationship map, on the household component, click **\+ Add Relationship**.
    - In the Group Members section, click **Edit**.
6. To add other members and relationships, see [Add Household Members and Relationships](https://help.salesforce.com/s/articleView?id=ind.fsc_add_hh_member.htm&release=264.0.0&type=5 "Add members to a household, and relate businesses, trusts, and other people to the household members. Define how to summarize the members’ activity and financials at the household level.").

You can add members from the Relationships tab on the household profile or, if your instance uses the individual model, with the Create Individual builder.

#### See Also

- [Add Household Members and Relationships](https://help.salesforce.com/s/articleView?id=ind.fsc_add_hh_member.htm&language=en_US)