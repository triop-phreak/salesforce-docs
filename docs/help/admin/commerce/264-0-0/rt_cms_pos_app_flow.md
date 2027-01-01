---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd17bc412d5b21ec7214094af03e6a23d8fde05ac644212c38106437522a18e7
title: Point of Sale App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_pos_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_pos_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9c6287ef948542c89bb7e44c0f2145bc7c72f0142f030ed243e11cfb6c2b846
description: Point of Sale app flow ensures secure transactions requiring manager approval.
products:
  - Commerce
release: "264"
---
# Point of Sale App Flow

Point of Sale app flow ensures secure transactions requiring manager approval.

If a policy is configured, a store associate attempting a transaction requiring a manager override sees a prompt, as shown in the screenshot. In this example, a store associate is editing an order. After the manager provides credentials and approves the transaction, their manager ID is recorded in the Electronic Journal under "Approver ID."

![Manager Override Prompt in App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_app_approver_id.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The app logs the manager approval ID for these policies: Bank Deposit, Cash Audit, Cash Pickup, Close Store, Create Till, Employee Sale, Expense, No Receipt Return, No Sale, Pay In, Pay Out, Price Correction, Reconcile Till, Reuse Old Till, Safe Float, and Till Float.