---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc8d636af57c19b82f95a71a20ba011f80087f9c09625fa60f57a3512ba49f8
title: Assign the Teller Access Permission Set (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_teller_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_teller_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 502cbb48c0ec977e56a0b3d6743e8ed132983fe86c00d19a62c4404b04fe26ac
description: Create a teller user profile and a teller user before assigning the Teller Access permission set.
products:
  - Financial Services
release: "264"
---
# Assign the Teller Access Permission Set (Managed Package)

Create a teller user profile and a teller user before assigning the Teller Access permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From **Setup**, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **New Profile**.
3. For Existing Profile select **Standard User**.
4. Enter a profile a name, such as Teller.
5. Save your changes.
6. From **Setup**, in the Quick Find box, enter Users, and then select **Users**.
7. Click the user to be assigned the teller profile.
8. Click **Edit**, and set Profile to Teller.
9. Save your changes.
10. Under Permission Set Assignments, click **Edit Assignments**.
11. Assign the Financial Services Cloud Basic and Teller Access permission sets.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If tellers perform associate-level or higher tasks, you can assign Financial Services Cloud Standard permissions in place of Financial Services Cloud Basic.
12. Save your changes.

Here’s an overview of the Teller Access permission set.

| Objects | Access |
| --- | --- |
| Account Account Relationship | Read, Create, Edit |
| Alerts | Read, Edit, Delete, View All Records, Modify All Records |
| Assets and Liabilities | Read |
| Billing Statements | Read |
| Cards | Read |
| Charges and Fees | Read |
| Contact Contact Relationship | Read, Create, Edit |
| Education | Read, Edit, Delete |
| Employment | Read |
| Financial Account Roles | Read |
| Financial Accounts | Read |
| Financial Account Transactions | Read |
| Financial Goals | Read |
| Financial Holdings | Read |
| Identification Documents | Read |
| Life Events | Read |
| Reciprocal Roles | Read |
| Revenues | Read |
| Rollup By Lookup Configurations | Read |
| Rollup By Lookup Filter Criteria | Read |
| Securities | Read |