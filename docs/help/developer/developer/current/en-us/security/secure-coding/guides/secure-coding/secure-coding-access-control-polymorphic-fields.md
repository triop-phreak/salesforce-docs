---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d50c47db5d461c311d304eb3be2b69160a1662472cd3f97b7037208239e148ac
title: Enforce Access Control for Polymorphic Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-access-control-polymorphic-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-access-control-polymorphic-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8819ff9bd049e4b965a70611bc185085de1bb530773ab1cd6d2dfaa274e6c997
products:
  - Security
---

# Enforce Access Control for Polymorphic Fields

For polymorphic relationships like `WhoId`, `WhatId`, or `ParentId`, parent record permissions govern access. Use `USER_MODE` to automatically enforce access control across both the child record and the related parent record. If `USER_MODE` isn't available, manually check access on the parent record.

Don't rely solely on child object methods like `FeedItem.isAccessible()` or `isCreateable()`. These methods check only general object-level permissions, not whether the running user has access to the specific record in `ParentId` or `WhatId`.

If the parent record is a restricted Account or Opportunity, users without access shouldn’t be able to interact with its feed. Failing to check parent access can cause:

-   **Data leakage**: Users can view internal updates, Chatter posts, or record names that they aren't authorized to view.
-   **Unauthorized updates**: Users can insert a `FeedItem` record onto a sensitive case record that they can't view.

This risk applies to both SOQL queries and DML operations.

## Enforce Security with User Mode

Using `AccessLevel.USER_MODE` in `Database` methods or `as user` in DML operations is the most effective way to handle polymorphic relationships. The platform automatically resolves polymorphic lookups and verifies that the running user has the necessary permissions on both the child record and the related parent record.

```apex
// USER_MODE automatically validates the relationship to the ParentId or WhatId
FeedItem post = new FeedItem(
    ParentId = '001XXXXXXXXXXXX',
    Body = 'Update regarding the parent record.'
);

try {
    // This checks CRUD, FLS, and Sharing for the FeedItem and its Parent
    insert as user post;
} catch (SecurityException e) {
    System.debug('Access Denied: The user lacks permissions on the FeedItem or the Parent record.');
}

```

## Check Related Parent Objects Manually

If you're unable to use `WITH USER_MODE` in SOQL or `as user` in DML, you must manually identify the `SObjectType` of the related record and perform the check on that specific object.

For Task records, the polymorphic `WhatId` field can reference different standard or custom objects, such as Account or Opportunity. Resolve the parent `SObjectType` and verify its accessibility before inserting the task.

```apex
public void createTask(Id relatedId) {
    // Identify the SObjectType of the 'WhatId'
    Schema.SObjectType parentType = relatedId.getSObjectType();

    // Perform the CRUD check on the Parent Object, not just the Task
    if (!parentType.getDescribe().isAccessible()) {
        throw new SecurityException('User does not have access to the related parent record.');
    }

    Task newTask = new Task(WhatId = relatedId, Subject = 'Manual Follow-up');
    insert newTask;
}

```

For `FeedItem` records, the polymorphic `ParentId` field references the record where the post appears. Resolve the parent `SObjectType` and verify its accessibility before inserting the feed item.

```apex
public void postToFeed(Id parentRecordId, String message) {
    Schema.SObjectType parentType = parentRecordId.getSObjectType();

    if (!parentType.getDescribe().isAccessible()) {
        throw new SecurityException('Permission denied for the related parent record.');
    }

    FeedItem post = new FeedItem(ParentId = parentRecordId, Body = message);
    insert post;
}

```
