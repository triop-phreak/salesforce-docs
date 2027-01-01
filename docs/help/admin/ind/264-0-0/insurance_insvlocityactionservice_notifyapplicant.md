---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a60a7d6a08500f54bf7fbb8e3122eeac11b94351a37ec6c3920b7506b1bfd10
title: InsVlocityActionService:notifyApplicant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insvlocityactionservice_notifyapplicant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insvlocityactionservice_notifyapplicant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4193f43e924b6c7f4ce2630a03c6445a681eb2d3812597ba6bfafd908d478b3
description: Use this service to send an email notification to applicants.
products:
  - Insurance
release: "264"
---
# InsVlocityActionService:notifyApplicant

Use this service to send an email notification to applicants.

This service is used in Vlocity State Model workflows when the Vlocity Actions are configured.

Class: `InsVlocityActionService`

Method: `notifyApplicant`

## How It Works

1. Takes an `Application__c` instance Id and retrieves the email address to be used as the recipient of the email notification.
    
    If the Primary Applicant Contact (`PrimaryContactId__c`) field has a value, the service retrieves the email address in the contact record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    In the case of Health Provider applications, this represents the Individual Provider applicant.
    
    If the Account (`AccountId__c`) field has a value, the service retrieves the email address in the account record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    In the case of Health Provider applicants, this would represent an Organizational Provider applicant.
2. Email is sent with the template specified in the `emailTemplateName` value from `invokeMethodInput`. The place holder {0} can be used in the template to be used as the application's reference link.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    {0} is the only available placeholder that can be used as a reference link.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168109e123">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168109e129">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d168109e123 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168109e129 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the Application instance
                (<code>Application__c</code>)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d168109e123 ">
              <p style="margin-bottom:0;">
                <code>invokeMethodInput</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168109e129 ">
              <p>Required.</p>
              <p>The <code>InvokeMethodInput__c</code> value
                set in the Vlocity Action instance is passed on at runtime during the
                execution of the Vlocity State Model.</p>
              <p>Set the value for the
                <code>emailTemplateName</code> with the name of the
                <code>EmailTemplate</code> instance to be used for the email
                notification:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{'emailTemplateName': 'Applicant Notification Email Template'}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format for the input JSON:

```
{ 
   "Id": <Application__c Id>,
   "invokeMethodInput": {"emailTemplateName": <Email Template Name>}
}
```

And here's what a real-life example might look like:

```
{ 
   "Id": "a046g00000FGItyAAH",
   "invokeMethodInput": {"emailTemplateName": "Applicant Notification"}
}
```

## Output JSON

The output is a simple true/false success message.

```
{'emailSentSuccessfully': true/false}
```