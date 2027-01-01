---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 926c4c909ed4a3a145eaf592deee50c1302ac32212d404eb84d8eae8ab51783e
title: Add Visualforce Page to Contract Type for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_visualforce_page_to_contract_type_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5ff20fc91bbf8235994b406edfa2aa5e57f799b4752a7408ded36fef40d4f3f
description: Add a Contract Terms section to the Default contract type by editing the layout.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Visualforce Page to Contract Type for CME Spring '22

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