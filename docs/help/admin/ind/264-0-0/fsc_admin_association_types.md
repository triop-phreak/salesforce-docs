---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d2b00af77bad4b904af07497b4856c0488693407429a1d11957c82cb2afcbf4
title: Set Up Association Types (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_association_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_association_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0df2b927e5e677b57197eb2ac032537ae4abd4abbc82de46796cd63539ac1dd
description: Control how account account relation records are displayed in the Relationship Map and the Actionable Relationship Center components using the Association Type picklist.
products:
  - Financial Services
release: "264"
---
# Set Up Association Types (Managed Package)

Control how account account relation records are displayed in the Relationship Map and the Actionable Relationship Center components using the Association Type picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

The Association Type field on the Account Account Relation object specifies types of relationships between two accounts. For example, if your customers work with subcontractors and you want to capture those AARs, add Subcontractor as a Association Type picklist value.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)

Warning The values with the API Names **Group**, **Member**, and **Peer** must always be activated in the Association Type picklist. You can change display values for these entries but not API Names. If these three entries are not activated, Relationship Map, Group Builder, and Actionable Relationship Center will not work as expected.

1. From Setup, select **Object Manager**.
2. Click the **Account-Account Relation** object.
3. Click **Fields & Relationships** in the left-hand menu.
4. Click **Association Type**.
5. In the Values section, verify that the three required entries with the API Names **Group**, **Member**, and **Peer** are listed.
    
    ![The three Association Types values required for the Actionable Relationship Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_association_types.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If any of the required entries appear in the **Inactive Values** list, click **Activate** to move each one back to the **Values** list.
6. (Optional) Create other descriptive Association Type values as needed.
    1. In the **Values** section, click **New**.
    2. Enter one or more new picklist values into the text area, then click **Save**.