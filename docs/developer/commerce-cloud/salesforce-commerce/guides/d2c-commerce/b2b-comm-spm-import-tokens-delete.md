---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e927410dbd68accfd9e29e3be9719f6524d66fd45e7f1b7f239c16abefea97
title: Delete a Saved Payment Method Using the sObject API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-comm-spm-import-tokens-delete.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-spm-import-tokens-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcccce682c4d59ba649970f178c094abd0cd256b2754595370256dc54bbf3210
products:
  - B2B Commerce
---
# Delete a Saved Payment Method Using the sObject API

Use the SavedPaymentMethod sObject API to delete a Saved Payment Method (SPM) record directly in Salesforce.

**Resource**

`/services/data/{version}/sobjects/SavedPaymentMethod`

**Resource example**

`https://<my-domain>.salesforce.com/services/data/66.0/sobjects/SavedPaymentMethod/12qSxxxxx000qKsHYAU`

**HTTP method**

DELETE

You can also delete a SPM record directly from the Salesforce UI. Here’s a sample UI showing the implementation of the delete action.

![Diagram of the workflow for deleting a saved payment method record](https://developer.salesforce.com/media/d2c-commerce/delete_spm_record.png '{"class": "image-lg", "title": "Delete Saved Payment Method"}')

**See Also**

- [_REST API Developer Guide_: Delete a Record](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_delete_record.htm)
