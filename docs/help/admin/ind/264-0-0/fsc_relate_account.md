---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dad220576356ce174d311cee15f9e11fc9156661ef41cdce37a3e3bfb0a4340
title: Relate a Business, Trust, or Another Household to a Household (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_relate_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_relate_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a581f6256de2a6965d26bc727f883cb9773556020b07acedf6926eba63cb7f
description: Associate a business, trust, or another household with a household to track the full picture of a household’s relationships.
products:
  - Financial Services
release: "264"
---
# Relate a Business, Trust, or Another Household to a Household (Managed Package)

Associate a business, trust, or another household with a household to track the full picture of a household’s relationships.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can associate a business, trust, or another household only with a household entity, not with a client. To track a client’s relationship with a business, trust, or another household, associate the entity with the client’s household.

1. On the Relationships tab of the household profile,
    
    1. On the relationship map, click **\+ Add Account**.
    
    Alternatively, you can also add an account from the Related Accounts section. In the Related Accounts section, click **New**.
2. For Account, verify the name of the household that the account is associated with.
3. Click the **Related Account** field, and select an existing account, or click **\+ New Account**. Do the following for a new account.
    1. If the related account is another household, select the **Household** record type. If the related account is a business or trust, select the **Business** record type. Then click **Next**.
    2. Enter the account’s name and other optional information.
    3. Save the account record.
4. For Related Role, search for the role that describes how the account is associated with the household.
5. On a related account, to delete a related account relationship click **Delete Relationship**.
6. On a related account, to remove a relationship from the relationship map click **Remove from Graph**.
    
    This also deactivates the related ACR record.
7. Save the related account record​.