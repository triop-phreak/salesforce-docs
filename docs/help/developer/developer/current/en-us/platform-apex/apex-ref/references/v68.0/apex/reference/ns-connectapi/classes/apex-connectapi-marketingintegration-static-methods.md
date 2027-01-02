---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ead956380add5cda7d1d6bf9d5c3072e777557343672fb2a69f9a8b5fd8342a
title: MarketingIntegration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-marketingintegration-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-marketingintegration-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8f6266453b9260706286387d2f5193b249becd3e1bbffbcc66d7343f0d4ea5e
products:
  - Salesforce Platform
---

# MarketingIntegration Class

Get, save, and submit a microsites marketing integration form for an Experience Cloud site.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## MarketingIntegration Methods

The following are methods for `MarketingIntegration`. All methods are static.

`MarketingIntegration` methods make calls to Marketing Cloud Engagement REST APIs to create, query, and insert data to the data extension object. If the API returns errors, ConnectinApex error messages include the [error code and message](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/error-handling.htm) from Marketing Cloud Engagement.

-   **[getForm(siteId, formId)](#getformsiteid-formid)**  


    Get a marketing integration form for an Experience Cloud site.

-   **[saveForm(siteId, formInput)](#saveformsiteid-forminput)**  


    Save a marketing integration form for an Experience Cloud site.

-   **[submitForm(siteId, formId, formSubmissionInput)](#submitformsiteid-formid-formsubmissioninput)**  


    Submit a marketing integration form for an Experience Cloud site.


### `getForm(siteId, formId)`

Get a marketing integration form for an Experience Cloud site.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Form getForm(String siteId, String formId)`



#### Parameters

- _siteId_

    - : Type: String

      ID for the Experience Cloud site.

- _formId_

    - : Type: String

      ID of the form.

#### Return Value

Type: [`ConnectApi.Form`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-form.md)

### `saveForm(siteId, formInput)`

Save a marketing integration form for an Experience Cloud site.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Form saveForm(String siteId, ConnectApi.FormInput formInput)`



#### Parameters

- _siteId_

    - : Type: String

      ID for the Experience Cloud site.

- _formInput_

    - : Type: [`ConnectApi.FormInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-form.md)

      A `ConnectApi.FormInput` object to save.

#### Return Value

Type: [`ConnectApi.Form`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-form.md)

#### Usage

This method attempts to create a read-only data extension in Marketing Cloud Engagement. A Marketing Cloud Engagement admin can change the read-only setting. We recommend keeping the data extension as read-only to maintain schema consistency with the form.

### `submitForm(siteId, formId, formSubmissionInput)`

Submit a marketing integration form for an Experience Cloud site.

#### API Version

53.0

#### Available to Guest Users

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FormSubmission submitForm(String siteId, String formId, ConnectApi.FormSubmissionInput formSubmissionInput)`



#### Parameters

- _siteId_

    - : Type: String

      ID for the Experience Cloud site.

- _formId_

    - : Type: String

      ID of the form.

- _formSubmissionInput_

    - : Type: [`ConnectApi.FormSubmissionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-form-submission.md)

      A `ConnectApi.FormSubmissionInput` object to submit.

#### Return Value

Type: [`ConnectApi.FormSubmission`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-form-submission.md)

