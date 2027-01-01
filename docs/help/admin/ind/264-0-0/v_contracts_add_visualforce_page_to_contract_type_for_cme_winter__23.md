---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e784501363e7fdc06c5c155cf5d3128f9eaeb899aefc5133f98dd83530a888
title: Add Visualforce Page to Contract Type for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_visualforce_page_to_contract_type_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949d7f2d4f63cc5a6e94406fbd4a7b59bbe5e323ed7d9c7f3cbfec738d2546b3
description: Add a Contract Terms section to the Default contract type by editing the layout.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Visualforce Page to Contract Type for CME Winter '23 and Later Releases

Add a Contract Terms section to the Default contract type by editing the layout.

1. From the Contract Types tab, click **Default**.
2. From the Setup menu, choose **Edit Object**.
3. Click **Page Layouts**.
4. Click **Contract Type Layout**.
5. Locate the list of items in the top-left corner of the page that begins with **Fields** and **Buttons**.
6. Scroll to the end of this list and click **VisualForce Pages**.
7. Drag and drop a blank **Section** to the **Contract Type Detail** area.
8. In the Section Properties window, enter a **Name** such as Contract Type Term, choose the **1-Column** layout, and click **OK**.
9. Drag and drop the VisualForce page **ContractTypeTerm** into the blank section.
    
    If you don't see this page listed, click **VisualForce Pages** again.
10. **Save** the layout, which returns you to the Contract Type page.