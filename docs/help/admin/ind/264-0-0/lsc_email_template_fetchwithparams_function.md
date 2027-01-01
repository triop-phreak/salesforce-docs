---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f130dd31eeab9b82d0124ec39a1f76ae6e66c77fb89402eb845d25006f80b987
title: fetchWithParams Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_fetchwithparams_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_fetchwithparams_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac0951f3aa3f18cee1b72c35f40c7e8f55bff23ada2ba83d2f4b1a358276c295
description: Queries Life Sciences Customer Engagement data and returns results to the specified callback method.
products:
  - Life Sciences
release: "264"
---
# fetchWithParams Function

Queries Life Sciences Customer Engagement data and returns results to the specified callback method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

`EmailTemplate.fetchWithParams (query, params, callbackMethod)`

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128687e77">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128687e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e77 "><samp class="parmname">query</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e80 ">The query as a string.</td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e77 "><samp class="parmname">params</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e80 ">
              <p>Optional. The ability to specify the batch size. </p>
              <p>In the <samp class="parmname">params</samp>
                argument, use the <code>batchSize</code> attribute to set the number of records to
                return. A maximum of 100 records can be returned in each call. This example returns 75
                records.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>EmailTemplate.fetchWithParams('SELECT Id FROM Account',{'batchSize': 75}, 'processFetch');</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e77 "><samp class="parmname">callbackMethod</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128687e80 ">
              <p>The name of the JavaScript method that represents the queried results in the email and
                handles errors. </p>
              <p style="margin-bottom:0;">Enclose the callback method in single or double quotes.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

- You can fetch 100 records at once.
- To fetch related records, use a separate query.
- You can use aggregated and relationship queries.

## JavaScript Support

In the email template HTML, place JavaScript scripts inside the `<script type="text/javascript">` tag.

To make sure that JavaScript scripts execute in order, avoid using asynchronous functions such as `setTimeout`, `setInterval`, and `promises`. Otherwise, Life Sciences Customer Engagement doesn’t know when the template body is complete and ready for users to preview content or send emails.

## Limitations

- You can’t query Long Text Area-type fields with a `WHERE` clause.
- Child relationship queries such as `SELECT Id, (SELECT Id FROM Contacts) FROM Account)` aren’t supported.
- Avoid using global CSS styles, for example `div {background: red}`, as global styles are applied to the whole page. Instead, use parent based styles such as `.some-custom- container-class div {background: red}`.

## Results

In the Life Sciences Cloud mobile app, these events are logged so that you can identify how many times the function executes in the email.

- Delete
- Upsert
- Fetch
- Target isn't specified

## Example

This example email template uses the `doLoad` and `EmailTemplate.fetchWithParams` functions.

```
<!DOCTYPE html>
<html>
    <script type="text/javascript">
      function doLoad() {
        EmailTemplate.fetchWithParams('SELECT Id, Name FROM Account', {'batchSize': 100}, 'getAccountRecordsCallback2');
        EmailTemplate.fetchWithParams('SELECT Id, Name FROM Account', {'batchSize': 1}, 'getAccountRecordsCallback3');
      }
 
     function getAccountRecordsCallback2(data) {
       if(data.state === 'success') {
           const mustacheTarget = document.querySelector('#mainDiv2');
           const html = data.records.map((el)=>{
               if(el.Name){
                  return '<div class="renderedData">' +
                       '<span>' + el.Name + '</span>' +
                      '</div>'
               }
               EmailTemplate.fetchValidationFailed('No Name');
           }).join('');
           const div = document.createElement('div');
           div.innerHTML = html;
           mustacheTarget.append(div);
       }
     }
 
  function getAccountRecordsCallback3(data) {
       if(data.state === 'success') {
           const mustacheTarget = document.querySelector('#mainDiv3');
           const html = data.records.map((el)=>{
               if(el.Name){
                  return '<div class="renderedData">' +
                       '<span>' + el.Name + '</span>' +
                      '</div>'
               }
               EmailTemplate.fetchValidationFailed('No Name');
           }).join('');
           const div = document.createElement('div');
           div.innerHTML = html;
           mustacheTarget.append(div);
       }
     }
    </script>
    <body>
<title>Email query example with batch</title>

<h1>Email query example with batch</h1>
<h2>Account object (batch = 100):</h2>

          <p>EmailTemplate.fetchWithParams will pass the Names from Account object (batch = 100):</p>
          <div id="mainDiv2"></div>

<h2>Account object (batch = 1): </h2>
          <p>EmailTemplate.fetchWithParams will pass the Names from Account object (batch = 1):</p>
          <div id="mainDiv3"></div>
    </body>
</html>
```