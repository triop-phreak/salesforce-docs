---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a74d301acb4bc8c9a063d9ea13afc373f69a963a9636bb1933786602d8d77a91
title: Launch Omniscript from a List Button (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_omniscript_from_a_list_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_omniscript_from_a_list_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85240f59b7118add2338a5bf2360a6b3bbb4c9ede2865155ae1301a040fa92df
description: For the managed package runtime, configure an Omniscript to launch from a List button for a related list on a record page.
products:
  - Omnistudio
release: "264"
---
# Launch Omniscript from a List Button (Managed Package)

For the managed package runtime, configure an Omniscript to launch from a List button for a related list on a record page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, create an Apex class, paste in the following code, and click **Save**:
    
    ```
    public class tenPageSizeExt { 
       public tenPageSizeExt(ApexPages.StandardSetController controller) { 
          controller.setPageSize(10); 
       } 
    }
    ```
2. From the Omniscript designer, click **How to Launch**.
3. Copy one of the code examples under Embedded. Edit or remove the prefill parameter as needed.
    
    For example:
    
    ```
    <c--opportunity--updatestatus-english 
    prefill='\{"ContextId":"{!Account.Id}"}' layout="lightning">
    </c--opportunity--updatestatus-english>
    ```
4. From Setup, create a Visualforce page and specify a **Name** and **Label**.
5. Paste the code copied from the Omniscript between the `<apex:page>` and `</apex:page>` tags.
    
    For example:
    
    ```
    <apex:page>
    <c--opportunity--updatestatus-english 
    prefill='\{"ContextId":"{!Account.Id}"}' layout="lightning">
    </c--opportunity--updatestatus-english>
    </apex:page>
    ```
6. Add controller and formatting code to the `<apex:page>` tag, then click **Save**.
    
    For example:
    
    ```
    <apex:page standardController="Opportunity" recordSetVar="opportunities"
    tabStyle="Opportunity" extensions="tenPageSizeExt">
    <c--opportunity--updatestatus-english 
    prefill='\{"ContextId":"{!Account.Id}"}' layout="lightning">
    </c--opportunity--updatestatus-english>
    </apex:page>
    ```
7. From Setup, click **Object Manager** and go to the object page for the object relevant to the Omniscript.
    
    For example, type Opportunity in the search field and click **Opportunity**.
8. From the object page, click **Buttons, Links, and Actions**.
9. Click **New Button or Link**, specify a **Name** and **Label**, and specify a Display Type of **List Button**.
10. Select **Display Checkboxes (for Multi-Record Selection)** if your List button requires users to select individual records in the list.
    
    The related list type must be set to Enhanced List.
11. Change the Content Source to **Visualforce Page**.
12. From the Content dropdown, select the Visualforce page you created.
13. Click **Save**.
14. From the object page, click **List View Button Layout**.
15. Move the button you created from the **Available Buttons** list to the **Selected Buttons** list and click **Save**.