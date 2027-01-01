---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d2391bec58a5daaa191bf6570d91eeabb869b11cc1086935a837e1ff5c9aaa
title: Set Up Intelligent Document Automation Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_document_automation_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_document_automation_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bd6ddd02856ed4fe76c0b1d538f5044bb370c6eb6ed79a9a88f476bad48a8c4
description: Determine the users who work with documents and forms and give them the tools they need. For patient referrals, these users typically are case managers or intake coordinators.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Intelligent Document Automation Users

Determine the users who work with documents and forms and give them the tools they need. For patient referrals, these users typically are case managers or intake coordinators.

To make sure users can see documents they’ve transformed, keep the Document Checklist Item related list in the Received Document layout. (It's there by default. Don't remove it.)

1. Assign the permissions and permission sets that users need to work with documents and forms.
    1. In Setup, go to **Users**, and select the user you want to assign the permission set to.
    2. In the **Permission Set License Assignments** related list, click **Edit Assignments**.
    3. Add the Document Checklist and Intelligent Document Workspace permission sets to the list of Enabled Permission Sets.
    4. Save your changes.
        
        Assign the Document Checklist and Intelligent Document Workspace permission set licenses to the users that work with forms and documents.
2. Give your users full read-write access to the objects that handle form data.
    1. In Setup, go to **Profiles** and give your profile full read-write access to these objects:
        
        - Document Checklist Item
        - Location
        - OCR Document Scan Result (if you're also using Intelligent Form Reader)
        - Received Document
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_note.png)
            
            Note Provide read access to fields on the Received Document object. Scroll down to Field-level Security and make sure users have read access for these fields:
            
            - Active
            - Direction
            - Document Number
            - Name
            - Owner Name
            - Priority
            - Source
            - Status
        - Received Document Type
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_note.png)
            
            Note Provide read access to fields on the Received Document Type object. Scroll down to Field-level Security and make sure users have read access for these fields:
            
            - Document Type
            - Name
            - Page Number
            - Received Document
3. Make document checklist items visible to your users.
    1. Go to the object management settings for the Lead object and the Case object.
    2. Edit the page layout and add Document Checklist Items to the Related list for both objects.
    3. Save your changes.
4. Enable Salesforce to display document thumbnails that users can work with.
    1. In Setup, search for Feature Settings and open Salesforce Files.
    2. On the General Settings page, click **Edit**, and then select **Display alternative file previews**.
    3. Save your changes.
5. Consider setting up a queue to help users handle the incoming documents.
    
    1. In Setup, find Queues and click **New**.
        
        Give your queue a descriptive name, such as "Home Health Intake".
    2. Under Available Objects, select and add **Received Document** to the list of Selected Object.
    3. Under Queue Members, select the users who are engaged in receiving and routing documents.
        
        Add users to the queue, not groups. Document upload is supported only for users.
    4. Save your work.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_tip.png)
    
    Tip To make sure all incoming documents get processed, set up a generic queue that contains all documents from which they can be reassigned to other queues.
6. Consider using a flow to assign new received document records to the person or queue of your choice instead of to a default user.
7. If you’re using Intelligent Form Reader, enable users to pull patient data from forms into Health Cloud. Add the OCR Scan Result related list to the Received Document page layout.
    1. From the object management settings for Received Document, go to **Page Layouts**.
    2. Select **Received Document Layout** and go to **Related List**.
    3. Move **OCR Document Scan Results** to an editable portion of the page.
    4. Save your changes.

#### See Also

- [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader&type=5&language=en_US)
- [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues&type=5&language=en_US)