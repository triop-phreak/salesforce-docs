---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22269dd8257a110eb98c4ced959d87bbb3049ebb20212c7e9ae30557f07811c4
title: Set Up the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_the_vlocity_product_designer_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_product_designer_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6bf9412362b5d6befb8ead4dac9da8ee1a2cb6c3a31896b27a9f8621314ebce
description: Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up the Product Designer

Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.

1. If you're upgrading from Winter '21 or earlier releases, set up the Product Designer Lightning App:
    
    - From Setup, enter App Manager in the **Quick Find** box.
    - Click App Manager. The Lightning Experience App Manager page appears.
        
        ![Lightning Experience App Manager page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vdp_lex_appmgr.png)
    - Scroll down and click Vlocity Product Designer . If you do not see Vlocity Product Designer , but instead see Vlocity Product Console , then continue with the following steps.
    - Click the arrow on the right, then click Edit. The App Details and Branding page appears.
    - If the name is Vlocity Product Console :
        
        - In the App Name field, update the Label to Vlocity Product Designer.
        - In the **Description** field, type Manage Product Configuration.
        - Click Save.
    - From the left panel, click User Profiles.
    - Ensure that your Administrator profile is active under the **Selected Profiles** list.
    - Click Save.
    - Click Back to return to the Lightning Experience App Manager.
2. If you're upgrading to Summer '22 or later for the first time, set up the new document folder for the Product Designer:
    
    - For any existing documents, update their references to map to the new folder:
        
        - Open the developer console by clicking the Setup button and then **Developer Console**.
        - Click **Debug** and then **Open Execute Anonymous Window**.
        - Paste the following code and click **Execute**.
            
            ```
            String namespacePrefix = 'vlocity_cmt';
            List<folder> folderList = [SELECT Id, Name, NamespacePrefix FROM Folder where Name='ProductConsole'];
            Folder newFolder = null;
            Folder oldFolder = null;
            if(folderList.size() != 2) {
                return;
            }
            if(folderList[0].NamespacePrefix == namespacePrefix) {
                newFolder = folderList[0];
                oldFolder = folderList[1];
            } else {
                newFolder = folderList[1];
                oldFolder = folderList[0];
            }
             
            List<Document> documentList = [SELECT Id, FolderId FROM Document where FolderId = :oldFolder.Id];
            if(documentList.size() != 0) {
                for(Document doc : documentList) {
                    doc.FolderId = newFolder.Id;
                }
                update documentList;
            }
            ```
    - Delete the old document folder:
        
        - Switch to the Salesforce Classic by clicking your profile icon and then **Switch to Salesforce Classic**.
        - Click **+** to open the All Tabs page.
        - Click **Documents**.
        - From the Folder dropdown, select **ProductConsole**. Ensure that you select the folder that doesn't also include the namespace.
        - Click **Edit**.
        - Click **Delete** and then **OK**.