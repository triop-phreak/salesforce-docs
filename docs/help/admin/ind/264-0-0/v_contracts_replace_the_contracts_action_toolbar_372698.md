---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b149720cffb138f20f0f74801950dd44cbacfbec2f8395214a8f0e9237911370
title: Replace the Contracts Action Toolbar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_replace_the_contracts_action_toolbar_372698.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_replace_the_contracts_action_toolbar_372698.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44ee9ed013a16a863bef35a5afb5061b3edd50157cd1182c4cfd3a9241e4ceae
description: You can replace an existing Contracts action toolbar (a Visualforce page) with a Vlocity Action toolbar (a Lightning component).
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Replace the Contracts Action Toolbar

You can replace an existing Contracts action toolbar (a Visualforce page) with a Vlocity Action toolbar (a Lightning component).

1. Go to the Contracts page, and click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/setupicon.png) > Edit page.
2. Delete the existing Contracts action toolbar from the Visualforce page layout.
3. Add the Vlocity Action Toolbar to the page layout.
    1. On the left-hand side of the screen under Lightning Components, select Vlocity Action Toolbar.
    2. Drag and drop the Vlocity Action Toolbar into the page layout.
    3. In the Object Type field, enter **Contract**.
    4. In the Link Type field, enter **Other, Omniscript**.
    5. In the Display On field, enter **Web Client**.
    6. Save the page layout and click **Back**.