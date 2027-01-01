---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ceb5734b55082e3b99d6e902036e4e126e95ab86fb1b496b187f34d284e353e
title: Add Customer Roles for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_client_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_client_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ef7d8ccfa6716024e33b516716ff4176d52511124eeaee8d0aadfc9f1951b65
description: When users create a customer record, they specify the customer’s role within a household, such as client, spouse, domestic partner, or dependent. These roles are picklist values for the Role field on the Account Contact Relationship object. Define the roles that represent the types of household members that your firm tracks.
products:
  - Financial Services
release: "264"
---
# Add Customer Roles for Financial Services

When users create a customer record, they specify the customer’s role within a household, such as client, spouse, domestic partner, or dependent. These roles are picklist values for the Role field on the Account Contact Relationship object. Define the roles that represent the types of household members that your firm tracks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**, open **Account Contact Relationships**, then click **Fields & Relationships**.
2. Select **Roles**.
3. Delete the standard Salesforce roles picklist values.
4. Add picklist values as needed.
    
    We suggest the roles. Client, Dependent, Domestic Partner, Spouse, Grantor ,Beneficiary, Board Member, Employee, Trustee, and Other.
5. Save your changes.