---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e7f1711026a3a06244f94867f572851e4d4ea09ba9a9fdb7d488a129750d37a
title: Change a Visualforce Page by Using the Salesforce Console Integration Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-sample-vf.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sample-vf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a0116e790b9ded396372d2f362956a6c0be8fe4b81109cad157f19b99b560b
products:
  - Service Cloud
---

# Change a Visualforce Page by Using the Salesforce Console Integration Toolkit

Each implementation of Salesforce Console Integration Toolkit can look different. This example shows how to change the Salesforce console user interface using the Salesforce Console Integration Toolkit.

**note:** Due to third-party cookie restrictions in modern web browsers, Visualforce pages can’t load in Salesforce Classic console apps when third-party cookies are disabled. See [Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked](https://help.salesforce.com/s/articleView?id=003786014&type=1).

1.  Create a Visualforce page.

2.  Cut and paste the following sample code into your Visualforce page.

    This code demonstrates various functions of the Salesforce Console Integration Toolkit:

    
    ```apex_page
    <apex:page standardController="Case">
    
     <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">
            function openPrimaryTab() {
                sforce.console.openPrimaryTab(undefined, 
                   'https://www.example.com', true, 'example');
            }
            
            //The callback function that openSubtab will call once it has the ID for its primary tab
            var callOpenSubtab=function callOpenSubtab(result) {
                sforce.console.openSubtab(result.id, 
                   'https://www.example.com', true, 'example');
            };
            
            function openSubtab() {
                sforce.console.getEnclosingPrimaryTabId(callOpenSubtab);
            }
    
            //Sets the title of the current tab to "Example"
            function setTitle() {
                sforce.console.setTabTitle('Example');
            }
            
            //The callback function that closeTab will call once it has the ID for its tab
            var callCloseTab= function callCloseTab(result) {
                sforce.console.closeTab(result.id);
            }
            
            function closeTab() {
                sforce.console.getEnclosingTabId(callCloseTab);
            }
      </script>
    
       <A HREF="#" onClick="openPrimaryTab();return false">Open A Primary Tab</A> 
       <p/><A HREF="#" onClick="openSubtab();return false">Open A Subtab</A> 
       <p/><A HREF="#" onClick="setTitle();return false">Set Title to Example</A> 
       <p/><A HREF="#" onClick="closeTab();return false">Close This Tab</A> 
    
    </apex:page>
    ```

3.  Create a custom link for cases that use your Visualforce page.

4.  Edit the page layout for cases and add your custom link.

5.  Add any domains to the console’s allowlist.


**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.

Here’s the sample Visualforce page loaded in the console.

![output of sample visualforce page with various functions of the service cloud console integration toolkit](https://developer.salesforce.com/media/api-console/sample_console_vf_page.png)

**See Also**  


-   [*Visualforce Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/)
-   [*Salesforce Help*: Create and Edit Page Layouts](https://help.salesforce.com/apex/HTViewHelpDoc?id=customize_layoutcreate.htm)
-   [*Salesforce Help*: Allow Domains for a Salesforce Console in Salesforce](https://help.salesforce.com/apex/HTViewHelpDoc?id=console2_allowed_domains.htm)

