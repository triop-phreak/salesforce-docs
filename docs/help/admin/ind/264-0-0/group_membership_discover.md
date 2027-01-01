---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d4f8a48de6bf0b68e613eaf3de0251d7a5e76918861d9d4d08d372fa5b0e783
title: Discover Group Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_discover.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_discover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f33055254f74c17e479e47cdf23efccfad29401063ee51ac93527919166cc3e
description: Group Membership gives you the flexibility to organize relationships between people and organizations in meaningful ways. Create households or other groups and track relationships between individuals by using standard objects that are made for this purpose.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Discover Group Membership

Group Membership gives you the flexibility to organize relationships between people and organizations in meaningful ways. Create households or other groups and track relationships between individuals by using standard objects that are made for this purpose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_note.png)

Note Group Membership is different from the Householding feature, which is used in other Industries clouds such as Financial Services Cloud and Health Cloud. Net Zero Cloud uses only a subset of the Group Membership objects. Refer to these clouds’ documentation for more information.

A group is a collection of individuals whose relationships and shared attributes are important to how you serve them. For example, a group could consist of a household with family members and their relationships to professional service providers.

You can also use groups to organize individuals in other contexts, such as:

- Members of a professional or trade association
- Individuals who live in the same building or housing complex
- Your top customers or supporters

Consider a two-person household with a relationship to a business. Sam and Leah Mason are married, share a household, and use the financial advisory services of Cumulus Cloud Bank. Here's how you model the relationships between Sam, Leah, and Cumulus Cloud Bank by using the group membership objects.

![The business and person accounts for the Masons and Cumulus Cloud Bank are connected using account-contact relationships, contact-contact relationships, and account-account relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/group_membership_household/images/groupmembershipexample.png)

Let’s explore what each object represents in this example.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_note.png)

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

- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5&language=en_US)
- [Set Up Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&release=264.0.0&type=5 "To create and manage relationships, turn on prerequisite settings and Group Membership. Group Membership enables the Account Account Relationship, Contact Contact Relationship, Party Role Relationship, and Party Relationship Group objects.")
- [_Financial Services Cloud Admin Guide_: Groups (Householding)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&type=5&language=en_US)