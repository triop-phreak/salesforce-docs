---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c19cd3068b0ff1385de388115f5a77d0e2ea48691969b8988db3dc15dadab6b
title: Prepare Lightning Sync for Microsoft Exchange Web Services (EWS) Retirement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_productivity_ls_update_from_ews.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_ls_update_from_ews.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e19649557cd7aa0defccc1c0072c410b003a2a8cdaf8515b32c59ccc65268dca
description: Microsoft announced the retirement of Exchange Web Services (EWS) starting October 1, 2026. Lightning Sync configurations that use EWS won’t capture or sync data from Microsoft after EWS is retired. To prepare, review the Microsoft guidelines on migrating to Microsoft Graph, the recommended API for accessing Microsoft services. Or, plan to move from Lightning Sync to Einstein Activity Capture. Contact Salesforce Customer Support to evaluate your options for more information on the Salesforce connection to Microsoft Graph API (beta).
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prepare Lightning Sync for Microsoft Exchange Web Services (EWS) Retirement

Microsoft announced the retirement of Exchange Web Services (EWS) starting October 1, 2026. Lightning Sync configurations that use EWS won’t capture or sync data from Microsoft after EWS is retired. To prepare, review the Microsoft guidelines on migrating to Microsoft Graph, the recommended API for accessing Microsoft services. Or, plan to move from Lightning Sync to Einstein Activity Capture. Contact Salesforce Customer Support to evaluate your options for more information on the Salesforce connection to Microsoft Graph API (beta).

**Where:** This feature is available in Lightning Experience in Starter, Professional, Enterprise, Unlimited, and Einstein 1 Sales editions. It’s also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**Who:** This change affects Lightning Sync configurations that use organization-wide OAuth 2.0 with EWS to connect to Microsoft Office 365 or Microsoft Exchange Service Account.

#### See Also

- [_Salesforce Help:_ Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US)
- [_Salesforce Help:_ Move from Lightning Sync to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&language=en_US)