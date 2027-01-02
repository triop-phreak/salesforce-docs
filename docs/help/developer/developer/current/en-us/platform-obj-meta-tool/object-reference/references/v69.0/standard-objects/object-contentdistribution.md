---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8381153d7b80c8798b0009a93cdad283b44cf37fcaafd0e7478f19c9c879bd5
title: ContentDistribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentdistribution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdistribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b83e6b3c11aa698666a2f094ba1f543ac6d144c6faf255570e11dca45a178607
products:
  - Salesforce Platform
---

# ContentDistribution

Represents information about sharing a document externally.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Content deliveries must be enabled to query content deliveries.
- Users (including users with the “View All Data” permission) can query only the files that they have access to. If the file is managed by a Content Library, the user must have “Deliver Content” enabled in the library permission definition and be a member of the library. If the file isn’t managed by a Content Library, the user must have the “Enable Creation of Content Deliveries for Salesforce Files” permission.
- Users can query the `DistributionPublicUrl` and `Password` fields only if they are the file owner, if the file is shared with them, or if the `RelatedRecordId` specifies a record that the users can access.
- If the shared document is deleted, the delete cascades to any associated ContentDistribution. The ContentDistribution is still queryable by using the `QueryAll` verb.
- If the shared document is archived, the only fields that users can edit are `ExpiryDate` and `PreferencesExpires`.
- Customer Portal users can’t access this object.
- Guest users of Experience Cloud sites can't access or create this object.
- Chatter Free users can’t access this object.

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the shared document.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ContentDownloadUrl

- **Type:** string
- **Properties:** Nillable, Sort
- **Introduced:** API version 40.0
- **Description:** The link for downloading the file.

### ContentVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the shared document version.

This is a relationship field.
- **Relationship name:** ContentVersion
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### DistributionPublicUrl

- **Type:** string
- **Properties:** Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** URL of the link to the shared document.

### ExpiryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date when the shared document becomes inaccessible.

### FirstViewDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date when the shared document is first viewed.

### LastViewDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date when the shared document was last viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the content delivery.

### Password

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Description:** A password that allows access to a shared document.

### PdfDownloadUrl

- **Type:** string
- **Properties:** Nillable, Sort
- **Introduced:** API version 40.0
- **Description:** The link for downloading the file as a PDF.

### PreferencesAllowOriginalDownload

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the shared document can be downloaded as the file type that it was uploaded as.

When `false`, download availability depends on whether a preview of the file exists. If a preview exists, the file can’t be downloaded. If a preview doesn’t exist, the file can still be downloaded.

If the shared document is a link, it can’t be downloaded.

### PreferencesAllowPDFDownload

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the shared document can be downloaded as a PDF if the original file type is PDF or if a PDF preview has been generated.

### PreferencesAllowViewInBrowser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a preview of the shared document can be viewed in a Web browser.

### PreferencesExpires

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, access to the shared document expires on the date that’s specified by `ExpiryDate`.

### PreferencesLinkLatestVersion

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, users see the most recent version of a shared document. When `false`, users see the version of the document that’s shared, even if it isn’t the most recent version.

### PreferencesNotifyOnVisit

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the owner of the shared document is emailed the first time that someone views or downloads the shared document.

### PreferencesNotifyRndtnComplete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the owner of the shared document is emailed when renditions of the shared document that can be previewed in a Web browser are generated.

### PreferencesPasswordRequired

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a password, specified by `Password`, is required to access the shared document.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the record, such as an Account, Campaign, or Case, that the shared document is related to.

This is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CustomEntityDataTemplate, [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ViewCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times that the shared document has been viewed.

## Usage

Use this object to create, update, delete, or query information about a document shared externally via a link or via Salesforce CRM Content delivery.

The ContentDistribution object supports triggers before and after these operations: insert, update, delete. It supports triggers after undelete.

The VP of Marketing wants file authors to specify whether their files can be shared with external people using content delivery. He also wants some files to have a password. You can add a custom field

`DeliveryPolicy` on the ContentVersion object. Make the custom field a picklist with the values, `Allowed`, `Blocked`, and `Password required`. Add the field to the ContentVersion layout so that the user can set the delivery policy per file. Then, add an insert trigger for the ContentDistribution object to enforce the rules based on the delivery policy set in the file.

**note:** The `ContentVersionId` for `ContentDistribution` must be unique.

This trigger for the ContentDistribution object enforces the delivery policy rules for each file:

```
trigger deliveryPolicy on ContentDistribution (before insert) {
    for (ContentDistribution cd : trigger.new) {
        String versionId = DeliveryPolicyHelper.getContentVersionId(cd);
        ContentVersion version = [select DeliveryPolicy__c from ContentVersion where Id = :versionId];
        String policy = version.DeliveryPolicy__c;
        if (policy.equals('Blocked')) {
            cd.addError('This file is not allowed to be delivered.');
        } else if (policy.equals('Password required')){
            if (!DeliveryPolicyHelper.requirePassword(cd)) {
                cd.addError('To deliver this file, set a password.');
            }
        } 
    }
}
```

The trigger calls this helper class:

```
public class DeliveryPolicyHelper {
    public static String getContentVersionId(ContentDistribution cd) {
        if (cd.ContentVersionId != null) {
            return cd.ContentVersionId;
        } else {
            String versionId = [select LatestPublishedVersionId from ContentDocument where Id = :cd.ContentDocumentId].get(0).LatestPublishedVersionId;
            return versionId;
        }
    }

    public static boolean requirePassword(ContentDistribution cd) {
        return cd.PreferencesPasswordRequired;
    }
}
```

**important:** Apex has a per organization limit of 10 concurrent requests that last longer than 5 seconds. A trigger that uploads files can easily hit this limit.

