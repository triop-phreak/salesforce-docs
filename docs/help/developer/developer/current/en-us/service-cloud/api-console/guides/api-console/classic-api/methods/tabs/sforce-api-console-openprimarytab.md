---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56b268806d5852540c08541014299fa3da5aa5ca7d5dd8725ad6b9d25e7b43f6
title: openPrimaryTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-openprimarytab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-openprimarytab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2574e48373e7cba43221935062549e8969c17bcf1fc70e4cdcddfcb3718b297
products:
  - Service Cloud
---



# openPrimaryTab()

Opens a new primary tab to display the content of the specified URL, which can be relative or absolute. You can also override an existing tab. This method is only available in API version 20.0 or later.

-   If the ID corresponds to an existing primary tab, the existing tab is redirected to the given URL because the Salesforce console prevents duplicate tabs.
-   If the URL is to a Salesforce object, that object displays as specified in the Salesforce console app settings. For example, if cases are set to open as a subtab of their parent accounts, and `openPrimaryTab()` is called on a case, the case opens as subtab on its parent account's primary tab.

If there's an error opening the tab, the error code is reported in the JavaScript console.

## Syntax

```javascript
sforce.console.openPrimaryTab(id:String, url:URL, active:Boolean, (optional)tabLabel:String, (optional)callback:Function, (optional)NAME)
```

Where `NAME` is a variable.

## Arguments

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Name
    </th>
    <th>
      Type
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>id</code>
    </td>
    <td>
      string
    </td>
    <td>
      ID of the primary tab to override.
      <p>
        Use
        <code>null</code>
        to create a new primary tab.
      </p>
      <p>
        If the ID corresponds to an existing primary tab, the existing tab is redirected to the given URL because the Salesforce console prevents duplicate tabs.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>url</code>
    </td>
    <td>
      URL
    </td>
    <td>
      URL of the opened primary tab.
      <p>
        If the URL is to a Salesforce object, that object displays as specified in the Salesforce console app settings. For example, if cases are set to open as a subtab of their parent accounts, and <code>openPrimaryTab()</code> is called on a case, the case opens as subtab on its parent account's primary tab.
      </p>
      <p>
        Users can open an external URL if it’s been added to the console’s allowlist.
      </p>
      <p>
        When using a relative URL, make sure that you include "<span style="font-family: monospace; background-color: #f5f5f5; padding: 2px 4px; border-radius: 3px;">/</span>" at the beginning of your URL. When pointing to a Visualforce page, use "<span style="font-family: monospace; background-color: #f5f5f5; padding: 2px 4px; border-radius: 3px;">/apex/</span>" at the beginning of your URL. Otherwise, your URL might not work as expected.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>active</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      If
      <code>true</code>
      , the opened primary tab displays immediately. If
      <code>false</code>
      , the opened primary tab displays in the background and the current tab maintains focus.
    </td>
  </tr>
  <tr>
    <td>
      <code>tabLabel</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional label of the opened primary tab. If a label isn't specified,
      <code>External Page</code>
      displays.
      <p>
        Add labels as text; HTML isn't supported.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>callback</code>
    </td>
    <td>
      function
    </td>
    <td>
      JavaScript method called upon completion of the method.
    </td>
  </tr>
  <tr>
    <td>
      <code>name</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional name of the opened primary tab.
      <p>
        This argument is only available in API version 22.0 and later.
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testOpenPrimaryTab();return false">
         Click here to open a new primary tab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testOpenPrimaryTab() {
            //Open a new primary tab with the salesforce.com home page in it
            sforce.console.openPrimaryTab(null, 'https://salesforce.com', false, 
                'salesforce', openSuccess, 'salesforceTab');
        }
        
        var openSuccess = function openSuccess(result) {
            //Report whether opening the new tab was successful
            if (result.success == true) {
                alert('Primary tab successfully opened');
            } else {
                alert('Primary tab cannot be opened');
            }
        };
        
  </script>

</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the tab successfully opened; `false` if the tab didn't open.|
|`id`|string|ID of the primary tab. IDs are only valid during a user session; IDs become invalid when a user leaves the Salesforce console.|

