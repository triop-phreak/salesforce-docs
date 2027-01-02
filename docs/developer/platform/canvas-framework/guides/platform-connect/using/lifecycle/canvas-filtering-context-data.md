---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08821dcdcb9ee7317d78a6b928a63980d8e7827e817a2924148761b405a722d2
title: Filtering CanvasRequest Context Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/lifecycle/canvas-filtering-context-data.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-filtering-context-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15033808fd5524d87c748b61ded1a298bbc84f8f28e2d0a5617cce81e4237758
products:
  - Salesforce Platform
---

# Filtering CanvasRequest Context Data

To filter out parts of the CanvasRequest Context data that gets sent to your canvas app, you need to provide an implementation of `Canvas.CanvasLifecycleHandler.excludeContextTypes()`.

Salesforce calls your implementation of `excludeContextTypes()` to determine what context information is sent to your app. Your implementation returns a set of context data to exclude or returns null (or an empty set) if you need to receive all context data. The set consists of values from the Canvas.ContextTypeEnum Apex enum type.

The enum values are used as follows::

- ORGANIZATION: Exclude context information about the organization in which the canvas app is running.
- RECORD_DETAIL: Exclude context information about the object record on which the canvas app appears.
- USER: Exclude context information about the current user.

Here’s an example `excludeContextTypes()` implementation that excludes the Organization and User context data:



```apex
public Set<Canvas.ContextTypeEnum> excludeContextTypes(){
    Set<Canvas.ContextTypeEnum> excluded = new Set<Canvas.ContextTypeEnum>();

    // Exclude the Organization and User context data
    excluded.add(Canvas.ContextTypeEnum.ORGANIZATION);
    excluded.add(Canvas.ContextTypeEnum.USER);

    return excluded;
}

```

When your canvas app receives CanvasRequest Context data, the JSON data does not include the “organization” and “user” sections.

Reference documentation for the Apex Canvas.ContextTypeEnum is provided in the [Apex Code Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro_chapter.htm).
