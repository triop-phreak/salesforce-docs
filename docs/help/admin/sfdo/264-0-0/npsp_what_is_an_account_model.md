---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248afbb3755ec36cbb21ca1b70efe6a4b90809de4541fe21555fef82c6dd5a7e
title: What is the Household Account Model?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_what_is_an_account_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_what_is_an_account_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52f19a96a4d2e439ba5b5dc80f68c17e1053f7a956120037dfaad321996f05c8
description: The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.
products:
  - Nonprofit
release: "264"
---
# What is the Household Account Model?

The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.

Salesforce was originally designed as a "Business-to-Business" (B2B) application. In the traditional B2B scenario, companies track other companies they sell to (Accounts). Each Account has people associated with it (Contacts), as well as "deals" (Opportunities). How all of these things relate to and interact with each other in Salesforce is known as an _account model_.

![Account model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/account_model_diagram_v01.png)

For the typical nonprofit, the B2B scenario doesn't apply. Rather than companies and deals, nonprofits generally care about people, relationships, and donations. Enter the Household Account model. In the Household Account model, people (Contact records) are grouped together into households (Account records). And donations (Opportunity records) are associated with people and households.

![Household Account model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/account_model_diagram_v02.png)

The Household Account model supports many sophisticated features, including Contact management for Household members, and address management.

The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note The Household Account model also supports organization Accounts (for example, other businesses, nonprofits, and religious organizations.) We recommend that you include all of your Contacts as members of a Household Account, and show relationships to organization accounts using Affiliations. For more information, see [Add and Manage Organization Accounts.](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_and_manage_organization_accounts.htm&release=264.0.0&type=5 "Organization Accounts allow your nonprofit to keep track of entities that are not individual constituents or households. Learn how to add and manage Organization Accounts.")

Nonprofit Success Pack supports two legacy account models. For more information, see [Legacy Account Models](https://help.salesforce.com/s/articleView?id=sfdo.npsp_legacy_account_models.htm&release=264.0.0&type=5 "An account model describes the relationship between Accounts, Contacts, and Opportunities. The Household Account Model is the default account model for Nonprofit Success Pack, and the one we strongly recommend. This article contains information about two legacy account models: The 1-to-1 Account Model, and the Individual Account Model.").