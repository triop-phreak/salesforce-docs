---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab187bf188d9bbac5c29b7e1ca053d6854707121bf43fd107fd8584679384b6a
title: exclude
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/ui-api-get-started-exclude.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-exclude.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 471ad2abfe1a7b3260d571636a0ce60f4f1a90611e1aff576cf4ef926da56755
products:
  - Salesforce Platform
---

# `exclude`

To exclude specific properties from a response body, use the `exclude` parameter in a query string or in a request body.

The value for the `exclude` query is a list of properties separated by bars (`|`). You must URL encode the bars as `%7C`. Include a forward slash before each property name.

The following request excludes both the `records` and `objectInfos` properties from a response body:

```nolang
/ui-api/record-ui/001R0000003IG0vIAG?exclude=/records%7C/objectInfos
```

The following table lists rules for using the `exclude` query parameter, and more examples.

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
      Exclude Value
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
      <code>exclude=/bar</code>
    </td>
    <td>
      <pre><code>{
                    "baz" : "baz 
                    value"
                    }</code></pre>
    </td>
  </tr>
  <tr>
    <td>
      This example incorrectly omits the forward slash in the property name.
    </td>
    <td>
      <pre><code>{
 "bar" : "bar value",
 "baz" : "baz value"
}</code></pre>
    </td>
    <td>
      <code>exclude=bar</code>
    </td>
    <td>
      400 error with error code INVALID_FILTER_VALUE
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
      <code>exclude=/foo%7C/bar</code>
    </td>
    <td>
      <pre><code>{
 "baz" : "baz 
value"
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
      <code>exclude=/someList/item/id</code>
    </td>
    <td>
      <pre><code>{
 "bar" : "bar value",
 "baz" : "baz value",
 "someList" : [
   {},
   {},
   {}
 ]
}</code></pre>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>
