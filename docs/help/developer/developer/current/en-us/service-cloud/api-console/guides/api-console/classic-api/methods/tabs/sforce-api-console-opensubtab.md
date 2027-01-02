---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d282e2e5ca47a8415337aeaa7e2ddefe1807ddd6a51f765a95f14878044a1cd8
title: openSubtab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-opensubtab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-opensubtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31be5b15509ae5200e185e4c6c7bf5a84e3687af0df7ce7d28f87eade3c7df48
products:
  - Service Cloud
---

# openSubtab()

Opens a new subtab (within a primary tab) that displays the content of a specified URL, which can be relative or absolute. You can also override an existing subtab. Use to open a new subtab on a primary tab via the primary tab's ID. This method is only available in API version 20.0 or later.

If there's an error opening the tab, the error code is reported in the JavaScript console.

## Syntax

```javascript
sforce.console.openSubtab(primaryTabId:String, url:URL, active:Boolean, tabLabel:String, id:String, (optional)callback:Function, (optional)name:String)
```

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
      <code>primaryTabId</code>
    </td>
    <td>
      string
    </td>
    <td>
      ID of the primary tab in which the subtab opened.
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
      URL of the opened subtab.
      <p>
        If the URL is to a Salesforce object, that object displays as specified in the Salesforce console app settings. For example, if cases are set to open as a primary tab, and
        <code>openSubtab()</code>
        is called on a case, the case opens as a primary tab.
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
      , the opened subtab displays immediately. If
      <code>false</code>
      , the opened subtab displays in the background and the current tab maintains focus.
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
      Optional label of the opened subtab. If a label isn't specified,
      <code>External Page</code>
      displays.
      <p>
        Add labels as text; HTML isn't supported.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>id</code>
    </td>
    <td>
      string
    </td>
    <td>
      ID of the subtab to override.
      <p>
        Use
        <code>null</code>
        to create a new subtab.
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
      Optional name of the opened subtab.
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

    <A HREF="#" onClick="testOpenSubtab();return false">
        Click here to open a new subtab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testOpenSubtab() {
            //First find the ID of the primary tab to put the new subtab in
            sforce.console.getEnclosingPrimaryTabId(openSubtab);
        }
        
        var openSubtab = function openSubtab(result) {
            //Now that we have the primary tab ID, we can open a new subtab in it
            var primaryTabId = result.id;
            sforce.console.openSubtab(primaryTabId , 'https://salesforce.com', false, 
                'salesforce', null, openSuccess, 'salesforceSubtab');
        };
        
        var openSuccess = function openSuccess(result) {
            //Report whether we succeeded in opening the subtab
            if (result.success == true) {
                alert('subtab successfully opened');
            } else {
                alert('subtab cannot be opened');
            }
        };
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/apex/HTViewHelpDoc?id=defining_custom_links.htm) in the Salesforce help.

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the subtab successfully opened; `false` if the subtab didn't open.|
|`id`|string|ID of the subtab. IDs are only valid during a user session; IDs become invalid when the user leaves the Salesforce console.|

