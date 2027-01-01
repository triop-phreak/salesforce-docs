---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4347e3db4aec6aa8f6f3de8e2f950f27e364b8f4c0a5ed99d6aeff3b3d99a511
title: sendEmailAsync(emailObject)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_sendemailasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_sendemailasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1a84bcaf2f075347b9b2b31d695b446ac927bb4a7fb5a535130d04464f68eb2
description: You can now send emails from within the Consumer Goods Cloud offline mobile app. Using this method opens the compose view of the email client on the device. If more than one email client is registered, then the user is given an option to choose the email client.
products:
  - Consumer Goods
release: "264"
---
# sendEmailAsync(emailObject)

You can now send emails from within the Consumer Goods Cloud offline mobile app. Using this method opens the compose view of the email client on the device. If more than one email client is registered, then the user is given an option to choose the email client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The user can click the email button next to the email address, which can be preset in the Customer module of the application. It opens the email client that has been installed on the mobile device with the specified email id. The email button is included in a Merger control.

The PhoneGap plugin provides the email functionality. The customizer calls `sendEmailAsync()` from the Facade API.

## Parameters

`emailObject`(Object)(Optional): An object containing the values for the following properties - toRecipients, ccRecipients, bccRecipients, subject, body.

## Returns

`result`(promise): The API returns a promise.

## Examples

```

Facade.sendEmailAsync();
Facade.sendEmailAsync({toRecipients: "example@example.com"});
Facade.sendEmailAsync({toRecipients: "example@example.com", subject: "Hi"});
Facade.sendEmailAsync({toRecipients: "example@example.com", subject: "Hi", body: "Hello World"});
```

You can validate whether the same email ID you see in the app is used by the `startPhoneCall(dial)` method, by clicking the Email icon and checking the Email Details dialog.

## Sample Code

```

<Action name="sendMail" actionType="LOGIC" call="ProcessContext::integration.sendMail">
   <Parameters>
      <Input name="myRec" value="ProcessContext::myRecipients"/>
      <Input name="myCC" value="ProcessContext::myCC"/>
      <Input name="myBCC" value="ProcessContext::myBCC"/>
      <Input name="mySub" value="ProcessContext::mySubject"/>
      <Input name="myBod" value="ProcessContext::myBody"/>
   </Parameters>  
</Action>
```