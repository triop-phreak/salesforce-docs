---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d069f449e00e52d5f6da87e9e58f1c3c35e7514fe32899846403877a1421fe11
title: Prepare Your Organization for Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c1f6965e9c07cd871f939adeca0b312007206ccc46ac483100145bc475087e
description: Before enabling person accounts, prepare your sharing settings and record types.
products:
  - Sales Cloud
release: "264"
---
# Prepare Your Organization for Person Accounts

Before enabling person accounts, prepare your sharing settings and record types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Person accounts can’t be turned off once they’re enabled. We recommend testing your person account implementation in a trial, development, or sandbox environment before having person accounts enabled for your active Salesforce organization.

1. Create at least one record type for business accounts. Salesforce creates a record type for person accounts when they’re enabled.
2. Set the organization-wide sharing settings to one of these two ways.
    
    - Set contacts to Controlled by Parent.
    - Set both accounts and contacts to Private.
3. Give at least ”Read” permission on contacts to all profiles that have at least ”Read” permission for accounts.