---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2393a87f19ef92f567c3a99aeb00743dfbe10ce12b981594d0c79e6ef84feb9
title: Scopes for DataFolder Objects in SOAP API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap-api-scopes-datafolder.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-datafolder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca7e804487df6e8165dc0e6728ccc6e04c9532ad79d21206da34585e927bbb10
products:
  - Marketing Cloud Engagement
---
# Scopes for DataFolder Objects in SOAP API

The scopes that you need to create, update, or delete a DataFolder object depend on the content type of the folder. For the Retrieve method, see [DataFolder](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-object-type.md#datafolder).

## `abtest`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `admin`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `asset`

The Create and Delete methods require either the `documents_and_images_write` or the `saved_content_write` scope.

The Update method requires the `documents_and_images_write` scope.

## `audience`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `automated_email`

The Create, Update, and Delete methods require the `email_write` scope.

## `automations`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `condensedlpview`

The Create, Update, and Delete methods require the `web_write` scope.

## `content`

The Create, Update, and Delete methods require the `saved_content_write` scope.

## `contextual_suppression_list`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `dataextension`

The Create, Update, and Delete methods require the `data_extensions_write` scope.

## `dcavailablecontent`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `document`

The Create, Update, and Delete methods require the `documents_and_images_write` scope.

## `email`

The Create, Update, and Delete methods require the `email_write` scope.

## `external_audience`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `filteractivity`

The Create, Update, and Delete methods require the `automations_write` scope.

## `filterdefinition`

The Create, Update, and Delete methods require either the `data_extensions_write` or the `list_and_subscribers_write` scope.

## `globalemail`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `globalemailsub`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `group`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `image`

The Create, Update, and Delete methods require the `documents_and_images_write` scope.

## `interaction`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `job`

No scope grants permission for the Create or Update methods for this type of folder.

The Delete method requires either the `email_write` or the `tracking_events_write` scope.

## `journey`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `list`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `measure`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `media`

The Create, Update, and Delete methods require the `documents_and_images_write` scope.

## `microsite`

The Create, Update, and Delete methods require the `web_write` scope.

## `micrositelayout`

The Create, Update, and Delete methods require either the `saved_content_write` or the `web_write` scope.

## `mysubs`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `organization`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `program`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `programs2`

The Create, Update, and Delete methods require the `automations_write` scope.

## `publication`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `queryactivity`

The Create, Update, and Delete methods require the `automations_write` scope.

## `recyclebin`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `salesforcedataextension`

The Create, Update, and Delete methods require the `data_extensions_write` scope.

## `salesforcesendsv5`

The Create, Update, and Delete methods require the `email_write` scope.

## `samplelist`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `shared_audience`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `shared_content`

The Create, Update, and Delete methods require the `saved_content_write` scope.

## `shared_contextual_suppression_list`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `shared_data`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `shared_dataextension`

The Create, Update, and Delete methods require the `data_extensions_write` scope.

## `shared_dcavailablecontent`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `shared_email`

The Create, Update, and Delete methods require the `email_write` scope.

## `shared_item`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `shared_portfolio`

The Create, Update, and Delete methods require the `documents_and_images_write` scope.

## `shared_publication`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `shared_salesforcedataextension`

The Create, Update, and Delete methods require the `data_extensions_write` scope.

## `shared_suppression_list`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `shared_template`

The Create, Update, and Delete methods require the `email_write` scope.

## `ssjsactivity`

The Create, Update, and Delete methods require the `automations_write` scope.

## `suppression_list`

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

## `survey`

The Create, Update, and Delete methods require the `saved_content_write` scope.

## `synchronizeddataextension`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `template`

The Create, Update, and Delete methods require the `email_write` scope.

## `triggered_send`

The Create, Update, and Delete methods require the `email_write` scope.

## `triggered_send_journeybuilder`

The Create, Update, and Delete methods require the `email_write` scope.

## `undefined`

No scope grants permission for the Create, Update, or Delete methods for this type of folder.

## `userinitiatedsends`

The Create, Update, and Delete methods require the `email_write` scope.

## See Also

- [Scopes Required for SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.md)
- [Authenticate Your SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authenticate-soap-api.md)
