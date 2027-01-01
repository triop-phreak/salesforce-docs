---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc4c53fe3ebf09d5dce433b4f1d09e6ca25a2b162e0717c6ce75d7ff9b8edbf5
title: Display Attributes on an Object Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_display_attributes_on_an_object_page_26403.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_display_attributes_on_an_object_page_26403.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3a5458904dc5c0a9b69aec582285d09c0d919a0c356a36437529593b79b33f
description: You can add an Attributes component to the Visualforce page for any object that supports attributes. For example, you can display Attributes that capture information about Opportunities.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Display Attributes on an Object Page

You can add an Attributes component to the Visualforce page for any object that supports attributes. For example, you can display Attributes that capture information about Opportunities.

To add Attributes to an object page by creating your own Visualforce component for that object, perform the following steps in Salesforce Classic:

1. From **Setup**, type **Pages** in Quick Find, then click **Visualforce Pages**.
2. Click **New**.
3. Add a Label and Name, for example, OpportunityAttributesPage.
4. Check the box labeled **Available for Lightning Experience, Lightning Communities, and the mobile app**.
5. In the Visualforce markup section, add the following code:
    
    ```
    <apex:page showheader="false" sidebar="false" standardcontroller="ObjectAPIName"> 
      <apex:stylesheet value="{!URLFOR($Resource.NS__bootstrap, '/bootstrap-3.2.0-dist/css/sfboot.min.css')}"> 
        <NS:SegmentComponent > </NS:SegmentComponent>
      </apex:stylesheet>
    </apex:page>
    ```
6. Replace ObjectAPIName with the API name of the object to which you want to add Attributes, for example, `Opportunity`.
7. Replace NS with the Namespace prefix of the installed package, which is located in **Setup > Installed Packages**. If there is no namespace, omit the NS instances and the colons that follow.
8. Click **Save**.
9. Click **Visualforce Pages** again to return to the list of pages.
10. Next to the new page, click **Security**.
11. Grant access to the profiles that need access to the new page, then click **Save**.
12. Navigate to the page for the object. For example, go to the Opportunities tab and click one of the Opportunity names.
13. Select **Edit Layout**.
14. In the Layout Editor, scroll the pane at the top left that begins with **Fields**, **Buttons**, **Custom Links**, and so on until you see **Visualforce Pages**.
15. Click **Visualforce Pages**.
16. Drag your new Visualforce component onto the layout.
17. Click **Save**.