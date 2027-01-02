---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f6f54263f44d969c25c50938b4174a53802be178e5bcda71e1f75556071dc2
title: PublishingService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-kbmanagement/publishingservice/apex-classes-knowledge-kbmanagement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-knowledge-kbmanagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce644b7c2bf316ece94b4dccdd7b9b8d5c71b769b2b34deb4bd95c8ad530df0b
products:
  - Salesforce Platform
---

# PublishingService Class

Use the methods in the `KbManagement.PublishingService` class to manage the lifecycle of an article and its translations.

## Namespace

[KbManagement](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-kbmanagement.md)

## Usage

Use the methods in the `KbManagement.PublishingService` class to manage the following parts of the lifecycle of an article and its translations:

-   Publishing
-   Updating
-   Retrieving
-   Deleting
-   Submitting for translation
-   Setting a translation to complete or incomplete status
-   Archiving
-   Assigning review tasks for draft articles or translations

**note:** Date values are based on GMT.

To use the methods in this class, you must enable Salesforce Knowledge.

## PublishingService Methods

The following are methods for `PublishingService`. All methods are static.

-   **[archiveOnlineArticle(articleId, scheduledDate)](#archiveonlinearticlearticleid-scheduleddate)**  


    Archives an online version of an article. If the specified scheduledDate is null, the article is archived immediately. Otherwise, it archives the article on the scheduled date.

-   **[assignDraftArticleTask(articleId, assigneeId, instructions, dueDate, sendEmailNotification)](#assigndraftarticletaskarticleid-assigneeid-instructions-duedate-sendemailnotification)**  


    Assigns a review task related to a draft article.

-   **[assignDraftTranslationTask(articleVersionId, assigneeId, instructions, dueDate, sendEmailNotification)](#assigndrafttranslationtaskarticleversionid-assigneeid-instructions-duedate-sendemailnotification)**  


    Assigns a review task related to a draft translation.

-   **[cancelScheduledArchivingOfArticle(articleId)](#cancelscheduledarchivingofarticlearticleid)**  


    Cancels the scheduled archiving of an online article.

-   **[cancelScheduledPublicationOfArticle(articleId)](#cancelscheduledpublicationofarticlearticleid)**  


    Cancels the scheduled publication of a draft article.

-   **[completeTranslation(articleVersionId)](#completetranslationarticleversionid)**  


    Puts a translation in a completed state that is ready to publish.

-   **[deleteArchivedArticle(articleId)](#deletearchivedarticlearticleid)**  


    Deletes an archived article.

-   **[deleteArchivedArticleVersion(articleId, versionNumber)](#deletearchivedarticleversionarticleid-versionnumber)**  


    Deletes a specific archived version of a published article.

-   **[deleteDraftArticle(articleId)](#deletedraftarticlearticleid)**  


    Deletes a draft article.

-   **[deleteDraftTranslation(articleVersionId)](#deletedrafttranslationarticleversionid)**  


    Deletes a draft translation.

-   **[editArchivedArticle(articleId)](#editarchivedarticlearticleid)**  


    Creates a draft article from the archived primary version and returns the new draft primary version ID of the article.

-   **[editOnlineArticle(articleId, unpublish)](#editonlinearticlearticleid-unpublish)**  


    Creates a draft article from the online version and returns the new draft primary version ID of the article. Also, unpublishes the online article, if _unpublish_ is set to `true`.

-   **[editPublishedTranslation(articleId, language, unpublish)](#editpublishedtranslationarticleid-language-unpublish)**  


    Creates a draft version of the online translation for a specific language and returns the new draft primary version ID of the article. Also, unpublishes the article, if set to `true`.

-   **[publishArticle(articleId, flagAsNew)](#publisharticlearticleid-flagasnew)**  


    Publishes an article. If _flagAsNew_ is set to `true`, the article is published as a major version.

-   **[restoreOldVersion(articleId, versionNumber)](#restoreoldversionarticleid-versionnumber)**  


    Creates a draft article from an existing online article based on the specified archived version of the article and returns the article version ID.

-   **[scheduleForPublication(articleId, scheduledDate)](#scheduleforpublicationarticleid-scheduleddate)**  


    Schedules the article for publication as a major version. If the specified date is null, the article is published immediately.

-   **[setTranslationToIncomplete(articleVersionId)](#settranslationtoincompletearticleversionid)**  


    Sets a draft translation that is ready for publication back to “in progress” status.

-   **[submitForTranslation(articleId, language, assigneeId, dueDate)](#submitfortranslationarticleid-language-assigneeid-duedate)**  


    Submits an article for translation to the specified language. Also assigns the specified user and due date to the submittal and returns new ID of the draft translation.


### archiveOnlineArticle(articleId, scheduledDate)

Archives an online version of an article. If the specified scheduledDate is null, the article is archived immediately. Otherwise, it archives the article on the scheduled date.

#### Signature

`public static Void archiveOnlineArticle(String articleId, Datetime scheduledDate)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_scheduledDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
Datetime scheduledDate = Datetime.newInstanceGmt(2012, 12,1,13,30,0);
KbManagement.PublishingService.archiveOnlineArticle(articleId, scheduledDate);
```

### assignDraftArticleTask(articleId, assigneeId, instructions, dueDate, sendEmailNotification)

Assigns a review task related to a draft article.

#### Signature

`public static Void assignDraftArticleTask(String articleId, String assigneeId, String instructions, Datetime dueDate, Boolean sendEmailNotification)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_assigneeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_instructions_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_dueDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

-   **_sendEmailNotification_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
String assigneeId = '';
String instructions = 'Please review this draft.';
Datetime dueDate = Datetime.newInstanceGmt(2012, 12, 1);
KbManagement.PublishingService.assignDraftArticleTask(articleId, assigneeId, instructions, dueDate, true);
```

### assignDraftTranslationTask(articleVersionId, assigneeId, instructions, dueDate, sendEmailNotification)

Assigns a review task related to a draft translation.

#### Signature

`public static Void assignDraftTranslationTask(String articleVersionId, String assigneeId, String instructions, Datetime dueDate, Boolean sendEmailNotification)`



#### Parameters

-   **_articleVersionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_assigneeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_instructions_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_dueDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

-   **_sendEmailNotification_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
String assigneeId = 'Insert assignee ID';
String instructions = 'Please review this draft.';
Datetime dueDate = Datetime.newInstanceGmt(2012, 12, 1);
KbManagement.PublishingService.assignDraftTranslationTask(articleId, assigneeId, instructions, dueDate, true);
```

### cancelScheduledArchivingOfArticle(articleId)

Cancels the scheduled archiving of an online article.

#### Signature

`public static Void cancelScheduledArchivingOfArticle(String articleId)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
KbManagement.PublishingService.cancelScheduledArchivingOfArticle (articleId);
```

### cancelScheduledPublicationOfArticle(articleId)

Cancels the scheduled publication of a draft article.

#### Signature

`public static Void cancelScheduledPublicationOfArticle(String articleId)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
KbManagement.PublishingService.cancelScheduledPublicationOfArticle (articleId);
```

### completeTranslation(articleVersionId)

Puts a translation in a completed state that is ready to publish.

#### Signature

`public static Void completeTranslation(String articleVersionId)`



#### Parameters

-   **_articleVersionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleVersionId = 'Insert article ID';
KbManagement.PublishingService.completeTranslation(articleVersionId);
```

### deleteArchivedArticle(articleId)

Deletes an archived article.

#### Signature

`public static Void deleteArchivedArticle(String articleId)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
KbManagement.PublishingService.deleteArchivedArticle(articleId);
```

### deleteArchivedArticleVersion(articleId, versionNumber)

Deletes a specific archived version of a published article.

#### Signature

`public static Void deleteArchivedArticleVersion(String articleId, Integer versionNumber)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_versionNumber_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
Integer versionNumber = 1;
KbManagement.PublishingService.deleteArchivedArticleVersion(articleId, versionNumber);
```

### deleteDraftArticle(articleId)

Deletes a draft article.

#### Signature

`public static Void deleteDraftArticle(String articleId)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
KbManagement.PublishingService.deleteDraftArticle(articleId);
```

### deleteDraftTranslation(articleVersionId)

Deletes a draft translation.

#### Signature

`public static Void deleteDraftTranslation(String articleVersionId)`



#### Parameters

-   **_articleVersionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleVersionId = 'Insert article ID';
KbManagement.PublishingService.deleteDraftTranslation (articleVersionId);
```

### editArchivedArticle(articleId)

Creates a draft article from the archived primary version and returns the new draft primary version ID of the article.

#### Signature

`public static String editArchivedArticle(String articleId)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String articleId = 'Insert article ID';
String id = KbManagement.PublishingService.editArchivedArticle(articleId);
```

### editOnlineArticle(articleId, unpublish)

Creates a draft article from the online version and returns the new draft primary version ID of the article. Also, unpublishes the online article, if _unpublish_ is set to `true`.

#### Signature

`public static String editOnlineArticle(String articleId, Boolean unpublish)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_unpublish_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String articleId = 'Insert article ID';
String id = KbManagement.PublishingService.editOnlineArticle (articleId, true);
```

### editPublishedTranslation(articleId, language, unpublish)

Creates a draft version of the online translation for a specific language and returns the new draft primary version ID of the article. Also, unpublishes the article, if set to `true`.

#### Signature

`public static String editPublishedTranslation(String articleId, String language, Boolean unpublish)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_language_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_unpublish_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String articleId = 'Insert article ID';
String language = 'fr';
String id = KbManagement.PublishingService.editPublishedTranslation(articleId, language, true);
```

### publishArticle(articleId, flagAsNew)

Publishes an article. If _flagAsNew_ is set to `true`, the article is published as a major version.

#### Signature

`public static Void publishArticle(String articleId, Boolean flagAsNew)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_flagAsNew_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
KbManagement.PublishingService.publishArticle(articleId, true);
```

### restoreOldVersion(articleId, versionNumber)

Creates a draft article from an existing online article based on the specified archived version of the article and returns the article version ID.

#### Signature

`public static String restoreOldVersion(String articleId, Integer versionNumber)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_versionNumber_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String articleId = 'Insert article ID';
String id = KbManagement.PublishingService.restoreOldVersion (articleId, 1);
```

### scheduleForPublication(articleId, scheduledDate)

Schedules the article for publication as a major version. If the specified date is null, the article is published immediately.

#### Signature

`public static Void scheduleForPublication(String articleId, Datetime scheduledDate)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_scheduledDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: Void

#### Example


```apex
String articleId = 'Insert article ID';
Datetime scheduledDate = Datetime.newInstanceGmt(2012, 12,1,13,30,0);
KbManagement.PublishingService.scheduleForPublication(articleId, scheduledDate);
```

### setTranslationToIncomplete(articleVersionId)

Sets a draft translation that is ready for publication back to “in progress” status.

#### Signature

`public static Void setTranslationToIncomplete(String articleVersionId)`



#### Parameters

-   **_articleVersionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Example


```apex
String articleVersionId = 'Insert article ID';
KbManagement.PublishingService.setTranslationToIncomplete(articleVersionId);
```

### submitForTranslation(articleId, language, assigneeId, dueDate)

Submits an article for translation to the specified language. Also assigns the specified user and due date to the submittal and returns new ID of the draft translation.

#### Signature

`public static String submitForTranslation(String articleId, String language, String assigneeId, Datetime dueDate)`



#### Parameters

-   **_articleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_language_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_assigneeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_dueDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String articleId = 'Insert article ID';
String language = 'fr';
String assigneeId = 'Insert assignee ID';
Datetime dueDate = Datetime.newInstanceGmt(2012, 12,1);
String id = KbManagement.PublishingService.submitForTranslation(articleId, language, assigneeId, dueDate);
```

