---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9d9bb72feae5d5f1b5c85273d843d82225c90eeabb472d64193162e1c3229f
title: fetchValidationFailed Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_fetchvalidationfailed_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_fetchvalidationfailed_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb6a249bcc0eff5069112bceb540bf90eb30e4c015e0066947029fd3b8be0fa0
description: Prevent sending emails with empty or invalid query data in Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# fetchValidationFailed Function

Prevent sending emails with empty or invalid query data in Life Sciences Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

`EmailTemplate.fetchValidationFailed (string)`

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184936e77">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184936e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d184936e77 "><samp class="parmname">string</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184936e80 ">
              <p>Optional. Contains a specific error message that users see when the query fails for a
                specific recipient. If left blank, users see the default error message. </p>
              <p style="margin-bottom:0;">After users
                remove the account from the list of recipients, they can send the email.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

Add the `EmailTemplate.fetchValidationFailed (string)` function in addition to `EmailTemplate.fetchWithParams (query, CallbackMethod)`.

## Example

This example uses the `EmailTemplate.fetchValidationFailed` function with the `doLoad()` and `EmailTemplate.fetchWithParams` functions.

```
<html>
    <script type="text/javascript">
 
      function doLoad() {
        EmailTemplate.fetchWithParams('SELECT Id, Name FROM Account WHERE Id = \'{{recipient.id}}\'', {'batchSize': 100}, 'getAccountRecordsCallback');
       }
 
       function getAccountRecordsCallback(data) {
        if(data.state === 'success') {
          const mustacheTarget = document.querySelector('#mainDiv');
          const html = data.records.map((el)=>{
            //Validates that the name field isn't empty.
             if(el.Name){
                return '<div class="renderedData">' +
                  '<span>' + el.Name + '</span>' +                   
                '</div>'
             } else {
                 //Marks the email invalid.
                 EmailTemplate.fetchValidationFailed('Type is missing');
             }
          
          }).join('');
          const div = document.createElement('div');
          div.innerHTML = html;
          mustacheTarget.append(div);           
       }
      }
  </script>
  <body>
         <p>Account Name:</p>
         <div id="mainDiv"></div>   
  </body>
</html>
```