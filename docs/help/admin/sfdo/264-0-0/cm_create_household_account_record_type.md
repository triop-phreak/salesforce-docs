---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c01cc7cf66413845baaf692cb51288850d41c7cdd2a77a28beb5ddc05927cf63
title: Create Household Account Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_create_household_account_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_create_household_account_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f2e6d85d6f69dc8326be3a7c74974b709b14bf907306d6a7418aa2e44579e5b
description: If you use Case Management in an org without NPSP, you need to create an Account record type for Household Account.
products:
  - Nonprofit
release: "264"
---
# Create Household Account Record Type

If you use Case Management in an org without NPSP, you need to create an Account record type for Household Account.

Case Management includes a single Account record type called Branch, which is meant to represent a branch of your organization. If you use Case Management in an org with NPSP, you get the NPSP Account record types:

- Household Account
- Organization Account

Using Case Management with NPSP also gives you the NPSP Household Account automation. See [Add a Household Account](https://help.salesforce.com/s/articleview?id=sfdo.npsp_add_a_household_account.htm) for more information.

To create an Account record type for Household Account:

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. In the list of objects, click **Account**.
4. Click **Record Types**.
5. Click **New**.
6. In the Existing Record Type field, select **Master**.
7. Enter the Record Type Label, Household Account. The Record Type Name is automatically populated.
8. Enter a Description.
9. Select **Active**.
10. Enable for all needed profiles.
11. Click **Next**.
12. Select **Apply one layout to all profiles**.
13. From the Select Page Layout List, select **Account Layout**.
14. Click **Save**.