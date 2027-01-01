---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 746395ff3b42dd048aa0730950dc6bddb94b09ee49e45d22275ec98205b9dd88
title: Relate a Contact to a Client or Household (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_relate_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_relate_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82d359a2fde652954699e6d250619ae87a24f8d70aa24e2a33fb083e1b2708b5
description: Add a lawyer, accountant, or other professional as a related contact. If the business contact is new, create a business account for the contact—every contact belongs to an account in Salesforce. Then associate the contact with a client or household by creating a contact for the business account.
products:
  - Financial Services
release: "264"
---
# Relate a Contact to a Client or Household (Managed Package)

Add a lawyer, accountant, or other professional as a related contact. If the business contact is new, create a business account for the contact—every contact belongs to an account in Salesforce. Then associate the contact with a client or household by creating a contact for the business account.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On the Accounts tab, click **New**.
2. Create a Business account record for the firm that the contact works for.
    
    If you’re adding a lawyer as the related contact, create an account record for the law firm.
3. On the Relationships tab of the client or household profile you want to add the contact,
    
    1. On the relationship map, click **\+ Add Contact**.
    
    Alternatively, you can also add a contact from the Related Contacts section. In the Related Contacts section, click **New**.
4. For Contact, select the household member that the business contact is associated with.
    
    The contact must be associated with a specific member, not with the household in general.
5. Click the **Related Contact** field. Select an existing contact, or click **\+ New Contact**. If it’s a new contact:
    1. If requested, select the **Business** record type. Click **Next**.
    2. Enter the contact’s last name, and select the account name that you created in the first step.
    3. Save the contact record.
6. For Related Role, select the role that describes how the contact is associated with the client.
7. Save the related contact record​.

The related contact appears on both the client and household profiles. The contact’s record detail page also shows the entities that the contact has relationships with.