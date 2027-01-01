---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb39aca5d2628d0d681ccfed167398c80b5e1716cd5bc638569e097f42467319
title: Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_page_layouts_374510.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_page_layouts_374510.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12c0ffe25a18b527cb95e2f48da6c4f28402220e4ea4c08bc0189e1548f241db
description: You create a new page layout and use that for the page layout for the Partner Community Login User profile.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Page Layouts

You create a new page layout and use that for the page layout for the Partner Community Login User profile.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Vlocity recommends that you create a custom profile because page layouts are linked to user profiles.

1. From **Setup**, in the Quick Find box, enter **Object**.
2. Click **Object Manager**.
3. Scroll down, and click **Contract**.
4. Click **Page Layouts**.
5. Click **New**.
6. In the **Existing Page Layout** field, select the standard layout to clone: **Contract (Vlocity Telecommunications Services) Layout**.
7. In the **Page Layout Name** field, enter a name for your new Lightning page layout (Example: Lightning Contract Layout).
8. Click **Save**.
9. Click **Visualforce Pages** in the list of layout items.
10. Remove the **ContractActionBar** section and the **ContractDocumentNewDisplay** section.
11. Save your new customized page layout.
12. From **Setup**, in the Quick Find box, enter **Profiles**.
13. Click **Profiles**.
14. Click **Partner Community Login User**.
15. Under **Page Layouts**, scroll to **Contract** and click **View Assignment**.
16. Click **Edit Assignment**.
17. For the Partner Community user that you're using, change the page layout to your customized page layout.
18. Click **Save**.