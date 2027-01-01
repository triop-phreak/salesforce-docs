---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3704e18e1519e67149c713573767118c8c21852ace98e9b9d7b030034344d1f0
title: Why Can’t I Create or Edit a Contract using Microsoft 365 Word?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_why_cant_i_create_a_contract_using_microsoft_365.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_why_cant_i_create_a_contract_using_microsoft_365.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56b01aec363f3fdcd508ebf33809f8dfdeed0fd220e1f74772b760786d314be5
description: To create or edit a contract using Microsoft 365, you must enable the View Setup and Configuration setting for your user profile.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Why Can’t I Create or Edit a Contract using Microsoft 365 Word?

To create or edit a contract using Microsoft 365, you must enable the View Setup and Configuration setting for your user profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This applies to customers on Summer '26 or earlier. From Winter '26 onward, non-admin and custom profile users no longer need the View Setup and Configuration admin permission to create or edit contracts in Microsoft 365 Word.

**Errors**

Contract document version can't be edited.

OR

We couldn't fetch the contract document version because of a configuration error or API failure. The document can't be opened in the Microsoft 365 editor. Ask your Salesforce admin for help.

**Solution**

1. From Setup, in the Quick Find box, enter Profiles and select it.
2. Click edit next to the profile that's assigned to the user trying to create or edit a contract using Microsoft 365.
3. From the Administrative Permissions section, select **View Setup and Configuration**.
4. Save your changes.