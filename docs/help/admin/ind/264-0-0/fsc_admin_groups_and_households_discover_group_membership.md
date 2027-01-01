---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 209ce00799c2db4f825f00dfd8174ffc3f3b6e0762b889a448fa3b4b323b47d6
title: Groups and Households Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_groups_and_households_discover_group_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households_discover_group_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e35a4270f0a15ac7f22256762dcadfa19d5dbbfa1c0cd02a36f8424b58b143
description: Group Membership gives you the flexibility to organize relationships between people and organizations in meaningful ways. Create households or other groups and track relationships between individuals by using standard objects that are made for this purpose.
products:
  - Financial Services
release: "264"
---
# Groups and Households Data Model

Group Membership gives you the flexibility to organize relationships between people and organizations in meaningful ways. Create households or other groups and track relationships between individuals by using standard objects that are made for this purpose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

A group is a collection of individuals whose relationships and shared attributes are important to how you serve them. For example, a group could consist of a household with family members and their relationships to professional service providers.

Consider a two-person household with a relationship to a business. Sam and Leah Mason are married, share a household, and use the financial advisory services of Cumulus Cloud Bank. Here's how you model the relationships between Sam, Leah, and Cumulus Cloud Bank by using the group membership objects.

![The business and person accounts for the Masons and Cumulus Cloud Bank are connected using account-contact relationships, contact-contact relationships, and account-account relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households/fsc_group_membership_example.png)

Let’s explore what each object represents in this example.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note In Salesforce Help and other documentation, the word _account_ by itself always refers to both business accounts and person accounts. We use the terms _business accounts_ and _person accounts_ when there are differences between the two types of accounts.

Business Account

Represents groups or organizations. In this example, one business account represents the Mason household, and the other business account represents Cumulus Cloud Bank. Business accounts can also represent a neighborhood, professional association, or another organization.

Party Relationship Group 

Designates a business account as a household or group and stores details about that group, such as its financial information. In this example, a household party relationship group relates to the Mason household business account to designate it a household and store details about its finances.

Person Account 

Represents individuals. Enabling person accounts is required to use the Group Membership guided flows. In this example, Sam and Leah each have a person account that contains both account and contact details.

Account Contact Relationship 

Relates a person account and a business account. In this example, Sam and Leah each have an account-contact relationship that connects their person accounts to their Mason household business account.

Contact Contact Relationship 

Relates person accounts to each other. Use two contact-contact relationships to map an inverse relationship, such as spouses. In this example, two contact-contact relationships connect Sam and Leah's person accounts. 

Account Account Relationship 

Relates business accounts to each other. Use two account-account relationships to map an inverse relationship, such as a customer and a business. In this example, two account-account relationships connect the Mason household business account with Cumulus Cloud Bank's business account. 

Party Role Relationship 

Describes account-account and contact-contact relationships. In this example, two party role relationships related to Sam and Leah's contact-contact relationships describe their relationship as Spouse-Spouse. In addition, Client-Advisor and the inverse Advisor-Client party role relationships describe the Mason Household and Cumulus Cloud Bank account-account relationships.

#### See Also

- [_Salesforce Developer Documentation:_ Groups and Households Data Model](https://developer.salesforce.com/docs/platform/data-models/guide/groups-and-household.html)