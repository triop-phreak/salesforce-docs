---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39cf9a0b59e549fae22eb0516b297a65dce06de0a538455254954778a38d0319
title: Direct Download of Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_directdownload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_directdownload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc7f7d5de16bbabfafee8caca731ec79e371f9995836f97dd4f4e9283ed1f7d4
description: Consumer Goods Cloud Mobile App Framework supports the direct download of mandatory attachments on a mobile device. The mandatory attachments are downloaded automatically during Initial Sync or First Sync of the Day.
products:
  - Consumer Goods
release: "264"
---
# Direct Download of Attachments

Consumer Goods Cloud Mobile App Framework supports the direct download of mandatory attachments on a mobile device. The mandatory attachments are downloaded automatically during Initial Sync or First Sync of the Day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

A method, BoSfReplicationCallback.requestMandatoryAttachmentDataAsync, is called by the app to retrieve a list of the requested attachments. The BoSfReplicationCallback.requestMandatoryAttachmentDataAsync method uses a helper method, Facade.getSfListOfAvailableAttachmentsAsync, to read the list of all available attachments that can be downloaded.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note This method is optional and can be used to avoid long sync times during visits.

The array of the attachment information that is returned is:

- Id: Unique ID of the attachment.
- LastModifiedDate: Timestamp of last modification as Unix epoch.
- Name: Name of the file.
- Body: Path of the attachment.
- BodyLength: Size of attachment in bytes.

## Sample Implementation of the Method

```
var deferred = when.defer();
Facade.getSfListOfAvailableAttachmentsAsync().then(
     function(attachmentData) {
         AppLog.info("Number of available attachments: ", attachmentData.length);
         var downloadRequest = [];
         for (var idx = 0; idx < attachmentData.length; ++idx){
              // Request only files that are larger than 2048
              if (attachmentData[idx].BodyLength > 2048){
                   AppLog.info("Requesting: ", attachmentData[idx].Body, " with a size of ", attachmentData[idx].BodyLength);
                   downloadRequest.push(attachmentData[idx]);
               }
          }
          deferred.resolve(downloadRequest);
       }, function(error){
          AppLog.error("Could not retrieve attachment list.", error);
          deferred.resolve([]);
       }
   );
var promise = deferred.promise;
```