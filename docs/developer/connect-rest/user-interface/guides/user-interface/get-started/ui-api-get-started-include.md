---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e48d896532ac6c84c37bc225e225df361b3656a64f9fadfc9f18d7f4eafd12ab
title: include
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/ui-api-get-started-include.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-include.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 407306adeef9f630c116777578f1d4ddb2c806ca1d39f250c8ad3737e9c5b905
products:
  - Salesforce Platform
---

# `include`

To limit the response body to specific properties, use the `include` parameter in a query string or in a request body.

The value for the `include` query string parameter is a list of properties separated by bars (`|`). You must URL encode the bars as `%7C`. Include a forward slash before every property name.

The following request includes only the `objectInfos` property and the `layouts` property in a response body:

```nolang
/ui-api/record-ui/001R0000003IG0vIAG?include=/objectInfos%7C/layouts
```

The following table lists rules for using the `include` query parameter.

<sfdocstbl><table>

<col>
</col>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Description
    </th>
    <th>
      Original Output
    </th>
    <th>
      Include Value
    </th>
    <th>
      Filtered Output
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      Filter properties by name. Include a forward slash (
      <code>/</code>
      ) before property names or the request returns an error.
    </td>
    <td>
      <pre><code>{
      "bar" : "bar value",
      "baz" : "baz value"
      }</code></pre>
    </td>
    <td>
      <code>include=/bar</code>
    </td>
    <td>
      <pre><code>{
      "bar" : "bar 
      value",
      }</code></pre>
    </td>
  </tr>
  <tr>
    <td>
      An example of incorrect naming that doesn’t include a forward slash before the property name.
    </td>
    <td>
      <pre><code>{
 "bar" : "bar value",
 "baz" : "baz value"
}</code></pre>
    </td>
    <td>
      <code>include=bar</code>
    </td>
    <td>
      400 error with error code
      <code>INVALID_FILTER_VALUE</code>
    </td>
  </tr>
  <tr>
    <td>
      Use a bar (
      <code>|</code>
      ) delimiter to filter multiple properties. URL encode the delimiter as
      <code>%7C</code>
      .
    </td>
    <td>
      <pre><code>{
 "foo" : "foo value",
 "bar" : "bar value",
 "baz" : "baz value"
}</code></pre>
    </td>
    <td>
      <code>include=/foo%7C/bar</code>
    </td>
    <td>
      <pre><code>{
  "foo" : "foo 
value",
  "bar" : "bar 
value",
}</code></pre>
    </td>
  </tr>
  <tr>
    <td>
      Identify an item in a list by its property name.
    </td>
    <td>
      <pre><code>{
 "bar" : "bar value",
 "baz" : "baz value",
 "someList" : [
   {
     "id" : "1"
   },
   {
     "id" : "2"
   } ,
   {
     "id" : "3"
   } 
 ]
}</code></pre>
    </td>
    <td>
      <code>include=/someList/item/id</code>
    </td>
    <td>
      <pre><code>{
 "someList" : [
   {
     "id" : "1"
   },
   {
     "id" : "2"
   } ,
   {
     "id" : "3"
   } 
 ] 
}</code></pre>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>
