---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24772f627c92ea7e771d2f2fb829302cfd0b3873afa332efae22c28a3cbad231
title: ContactRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5b281d0b65ab90b9544a202b73a00c77e029e26b07ef1b6fb49d7731ccd6bdb
products:
  - Salesforce Platform
---

# ContactRequest

Represents a customer’s request for support to get back to them about an issue.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AvailableCallbackAttempts

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Specifies the number of retries that are possible for a voice callback. Applies to calls routed through Omni-Channel Unified Routing. Valid values are `0` through `5`. The default is `0`.

### DelayBetweenCallbackAttempts

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Specifies the delay between voice callback attempts in minutes. Applies to calls routed through Omni-Channel Unified Routing. Valid values are `0` through `10,080`, and the default is `0`.

### IsCallback

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Determines how a voice call callback is handled after an agent accepts the callback work item.

If set to `true`, when an agent accepts the work item, the Omni-Channel utility doesn’t immediately dial the callback phone number. Instead, the agent can determine how to handle the call. For example, after the agent accepts the work item, they can view the callback details, transfer the call, or contact the end user at another phone number. If the agent makes a call by using click-to-dial, the call appears as a Callback call in the Omni-Channel utility.

If set to `false`, when the agent accepts the work item in the Omni-Channel utility, the contact request is opened. The agent can review callback details. If they call with click-to-dial, the call appears as an Outbound call in the Omni-Channel utility.

The default value is `false`.
- **Default value:** false

### IsPreviewCallback

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The contact request number.

### PreferredChannel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The channel the customer selected as their preferred method of communication in the contact request flow. For example:

- Phone

### PreferredPhone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number the customer provided when requesting help in the contact request flow.

### RequestDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 44.0
- **Description:** The description of the customer’s issue that they provided when requesting help in the contact request flow.

### RequestReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The reason the customer provided when requesting help in the contact request flow. These values are customizable in Object Manager. The default values are:

- Account
- Billing
- Case
- General
- Order
- Other
- Product

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The status of the contact request. For example:

- Abandoned
- Attempted
- Contacted
- New

For voice callbacks initiated through a callback request, Salesforce doesn’t update the Status field value. It remains set to New.

### WhatId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Salesforce record the contact request is related to, such as an account, case, opportunity, voice call, or work order.

This is a polymorphic relationship field.
- **Relationship name:** What
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CustomEntityDataTemplate, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WhoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Salesforce contact record the contact request is related to, such as a contact, lead, or user.

This is a polymorphic relationship field.
- **Relationship name:** Who
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Contact request records are created when a customer fills out an online form. This form is created using a flow that uses the type `ContactRequestFlow`. There’s a guided setup experience to create this flow on the Customer Contact Requests page in Setup. You then add the flow to an Experience Cloud site using either the Flows component or the Contact Request Button & Flow component.

Contact Request works in Experience Cloud sites, whether they require authentication or not. Make sure that your users have the Run Flows permission, including your Guest User profile. Without this permission, members won’t see the button or the form to submit contact requests.

By default, all Standard User and System Administrator profiles have access to the object. Make sure that your users profiles, like service agents, have at least read access on the contact request object.

You can create queues for contact requests and route them with Omni-Channel.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContactRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequestshare.md)

