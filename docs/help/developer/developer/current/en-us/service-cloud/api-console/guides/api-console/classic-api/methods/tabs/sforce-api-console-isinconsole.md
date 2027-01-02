---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3a062e2d1f8287c08a3a03534a5c4e7e984c9686cc9f9ff450411972930c8d5
title: isInConsole()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-isinconsole.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-isinconsole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35d670421dec7bc71c5f4b589e8d0e21387e30559724b5ac53ff6a9a477ab11e
products:
  - Service Cloud
---



# isInConsole()

Determines if the page is in the Salesforce console. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.isInConsole()
```

## Arguments

None

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testIsInConsole();return false">
         Click here to check if the page is in the Service Cloud console</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testIsInConsole() {
            if (sforce.console.isInConsole()) {
                  alert('in console');
               } else {
                  alert('not in console');
            }
        }
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

Returns `true` if the page is in the Salesforce console; `false` if the page is not in the Salesforce console.

