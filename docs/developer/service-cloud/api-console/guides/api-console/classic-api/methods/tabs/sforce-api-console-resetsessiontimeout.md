---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 556ed5c734ab3c0ba216f359061710fafee9a2fb757868f611aaa7bad92afb21
title: resetSessionTimeOut()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-resetsessiontimeout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-resetsessiontimeout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 458297b89e14ef79c08c522f7fee30f94505b1496ff7d451239d868aebcd618e
products:
  - Service Cloud
---



# resetSessionTimeOut()

Resets a session timeout for a console app. This method ensures that users can continue working on Visualforce pages without being prompted to log back in to the console when they return to a console tab or console component. This method is only available in API version 24.0 or later.

For more information, see [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5) in Salesforce Help.

## Syntax

```javascript
sforce.console.resetSessionTimeOut()
```

## Arguments

None

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testResetSessionTimeOut();">
           Click here to reset session timeout</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testResetSessionTimeOut() {
            sforce.console.resetSessionTimeOut();
        };
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

None

