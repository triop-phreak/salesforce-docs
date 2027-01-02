---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dfba504db0bbe194f0c2d81ef386652001dd662b06dda1ec3ff3f0ab6600492
title: Create an Email as a Quick Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-quick-actions-email.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f331e1e634ba854d791033c2da405fb1ef760c8e5177e779a10ba0953a430dad
products:
  - Salesforce Platform
---
# Create an Email as a Quick Action

To enable users to send an email from anywhere in Lightning Experience, you can [create a global quick action](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm). Alternatively, you can create an [object-specific email action](https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&type=5). After you create a global or object-specific email action, you can add predefined values and add the action to page layouts.

If the global quick action and object-specific action don't meet your requirements, consider using an LWC quick action. For example, use an LWC quick action if you want to:

- Display prequisite content before displaying the email composer
- Set predefined field values for an email based on user input

The LWC quick email action isn't supported in Experience Builder sites.

## Send an Email with an LWC Quick Action

Use APIs from the [`lightning/navigation` and `lightning/pageReferenceUtils` modules](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate.md) to create a QuickAction (Global) Send Email action, which opens an email draft with pre-populated field values.

In your component’s HTML file, import the navigation services from the `lightning/navigation` module and the page reference utilities from `lightning/pageReferenceUtils`.

Here's a basic syntax example that demonstrates how to display the email composer from an LWC quick action.

```javascript
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from "lightning/pageReferenceUtils";

export default class EmailQuickActionExample extends NavigationMixin(LightningElement) {
  handleClick() {
    var pageRef = {
      type: "standard__quickAction",
      attributes: {
        apiName: "Global.SendEmail",
      },
      state: {
        recordId: "00QB000000BLjUrMAL",
        defaultFieldValues: encodeDefaultFieldValues({
          HtmlBody: "Pre-populated text for the email body.",
          Subject: "Pre-populated Subject of the Email",
          To: "target@example.com",
        }),
      },
    };

    this[NavigationMixin.Navigate](pageRef);
  }
}
```

In this example, the `handleClick` function launches the email composer with pre-populated content on the Subject and Body text.

To include default text in the email composer, use the `encodeDefaultFieldValues` function. To populate the email with input from your component, pass the field values into the `encodeDefaultFieldValues` function.

## Default Email Field Values

By default, Salesforce prepopulates the To field with a contact or lead email address when you open the email action from the contact or lead record home pages. Ensure that the fields you specify in the `encodeDefaultFieldValues` function aren’t Read-Only in the Send Email global action’s layout. If the HTML Body and Subject fields are Read-Only, the email draft doesn’t include pre-populated text for those fields.

These fields are supported:

- `ValidatedFromAddress`
- `ToAddress`
- `CcAddress`
- `BccAddress`
- `Subject`
- `HTMLBody`
- `RelatedToId`

The `ValidatedFromAddress` field accepts an organization-wide email address or the running user's verified email address. The `Subject` and `HTMLBody` fields have no default value.

Only [fields that are available on the email quick action](https://help.salesforce.com/s/articleView?id=sales.send_email_quick_action_fields.htm) are supported. For example, `AttachmentId` and `ContentDocumentIds` aren't supported as they are not part of the email quick action layout.

For more information on the supported fields, see [_Object Reference for the Salesforce Platform_: EmailMessage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailmessage.htm).

## Example: Set the Email Recipient on a Contact

You can set predefined field values for an email based on user input. This example adds the `test@example.com` recipient to the To field.

To use this LWC quick action example, add it to the contact record page. The component retrieves the associated account ID on the contact that's being viewed using `@api recordId`, which makes the component aware of its [record context](https://developer.salesforce.com/docs/platform/lwc/guide/use-record-context.md). To retrieve the associated account ID, use the [`getRecord` wire adapter](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md).

```
import { LightningElement, api, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from "lightning/pageReferenceUtils";

import { getRecord } from "lightning/uiRecordApi";
import ACCOUNT_ID_FIELD from "@salesforce/schema/Contact.AccountId";

const fields = [ACCOUNT_ID_FIELD];

export default class SendEmailSimple extends NavigationMixin(LightningElement) {
@api recordId;
contact;
accountId;

  @wire(getRecord, { recordId: "$recordId", fields })
  wiredContact({ error, data }) {
    if (error) {
      // handle error
    } else if (data) {
      this.contact = data;
      this.accountId = this.contact.fields.AccountId.value;
      this.handleEmail();
    }
  }

  handleEmail() {
    var pageRef = {
      type: "standard__quickAction",
      attributes: {
        apiName: "Global.SendEmail",
      },
      state: {
        recordId: this.recordId,
        defaultFieldValues: encodeDefaultFieldValues({
          Subject: 'Pre-populated Subject of the Email',
          ToAddress: 'test@example.com',
          RelatedToId: this.accountId
        }),
      },
    };
    this[NavigationMixin.Navigate](pageRef);
  }
}
```

If a contact record includes an email field value, the `ToAddress` field displays both `test@example.com` and the contact's email. The `RelatedToId` field preselects the associated account on the contact if it's available.

## Example: Set the Email Recipient on User Input on an Account

Using an LWC quick action, you can display a helpful message before displaying the email composer. To improve usability, you can also get user input to help determine the field values on your email composer.

![A quick action that displays a record ID and record picker](https://developer.salesforce.com/media/use_quick_action_record_picker.png)

To use this LWC quick action example, add it to the account record page. The component displays a message with the account record ID using `@api recordId`, which makes the component aware of its [record context](https://developer.salesforce.com/docs/platform/lwc/guide/use-record-context.md). It uses the [`lightning-record-picker` base component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-picker) to let users search for a contact associated on the account they're viewing. When a user selects a contact, the [`getRecord` wire adapter](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md) retrieves the email for the selected contact and displays the email composer.

```
<template>
  <div class="slds-m-around_medium">
    <p>You are viewing record {recordId}. Please choose an email recipient.</p>
    <lightning-record-picker
      object-api-name="Contact"
      label="Contacts"
      filter={filter}
      display-info={displayInfo}
      onchange={handleEmailChange}
    >
    </lightning-record-picker>
  </div>
</template>
```

The `lightning-record-picker` base component uses the `filter` attribute to filter the searchable contacts to only those contacts that are associated to the account.

In your component's JavaScript, add an event handler using the `standard__quickAction` page reference type. Pass in the default field values using the `state` object.

**note:** This example assumes that an account record has at least one contact. For error handling, see the [`lightning-record-picker` base component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-picker).

```
import { LightningElement, api, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from "lightning/pageReferenceUtils";
import { getRecord } from "lightning/uiRecordApi";
import EMAIL_FIELD from "@salesforce/schema/Contact.Email";

const fields = [EMAIL_FIELD];

export default class SendEmail extends NavigationMixin(LightningElement) {
  @api recordId;
  @api contactId;
  contact;
  email;
  errors;

  // Limit the filter to contacts with
  // the AccountId that match the account's recordId
  get filter() {
    return {
      criteria: [
        {
          fieldPath: "AccountId",
          operator: "eq",
          value: this.recordId,
        },
      ],
    };
  }

  // Set the labels on the record picker results
  displayInfo = {
    primaryField: "Name",
    additionalFields: ["Title", "Email"],
  };

  // Set the user input on contactId,
  // which is used to retrieve the contact record using getRecord
  handleEmailChange(e) {
    this.contactId = e.detail.recordId;
  }

  // Retrieve the email information for the selected contact
  @wire(getRecord, { recordId: "$contactId", fields })
  wiredContact({ error, data }) {
    if (error) {
      console.log("getRecord error: ", error);
    } else if (data) {
      this.contact = data;
      this.email = this.contact.fields.Email.value;
      this.setEmail();
    }
  }

  // Display the email composer with predefined values,
  // including the retrieved email from the selected contact
  setEmail() {
    var pageRef = {
      type: "standard__quickAction",
      attributes: {
        apiName: "Global.SendEmail",
      },
      state: {
        recordId: this.recordId,
        defaultFieldValues: encodeDefaultFieldValues({
          Subject: "Pre-populated Subject of the Email",
          ToAddress: this.email,
          HtmlBody: "Pre-populated text for the email body."
        }),
      },
    };
    this[NavigationMixin.Navigate](pageRef);
  }
}
```

To make this component available as a quick action, update the `.js-meta.xml` configuration file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>59.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordAction</target>
      </targets>
      <targetConfigs>
        <targetConfig targets="lightning__RecordAction">
          <actionType>ScreenAction</actionType>
        </targetConfig>
      </targetConfigs>
</LightningComponentBundle>
```

Alternatively, you can create the email as a [headless action](https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-headless.md), which opens a modal with the email composer directly. Opening a modal that displays an email composer is similar to the [global Send Email action](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm).

**See Also**

- [Configure a Component for the Email Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-email-builder-component-steps.md)
- [_Salesforce Help_: Lightning Web Component Action](https://help.salesforce.com/s/articleView?id=platform.lightning_web_component_actions.htm)
- [_Salesforce Help_: Quick Action Layout](https://help.salesforce.com/s/articleView?id=platform.action_layout_editor_about.htm)
- [_Salesforce Help_: Email Action Considerations](https://help.salesforce.com/s/articleView?id=sales.send_email_action_considerations.htm)
