---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e3d41b9515f95ddf6b742038bac674c06fd7fab1024c6176a26b8058afdf661
title: Build a CMS Connect Root Path and Component Paths
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-connection-paths.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-connection-paths.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792666ccab63add8b173a6832f53d94f10228799fb8e9c2191e3192bc3b8dad6
products:
  - Salesforce CMS
---
# Build a CMS Connect Root Path and Component Paths

When configuring a CMS connection, enter a root path. A root path can save you time when adding CMS Connect components to your pages in Experience Builder. A root path uses placeholders for the common parts of content URLs. Root paths from Adobe Experience Manager, for example, start with `/content`. Instead of entering the full path for each component, enter only the component-specific part of the path.

The full path to a banner component is:

```html
content/capricorn/{language}/banner.html
```

Enter `content/capricorn/{language}` for the root path, and enter `/banner.html` for the component path in the Builder.

Entering a root path isn’t necessary when setting up a connection. If you leave it blank, you must enter full paths for your header, footer, and components (content fragments).

You can include placeholders for language and component in your root path. If you don’t include them, we add them in invisibly.

This root path:

```html
content/capricorn
```

is read as:

```html
content/capricorn/{language}/{component}
```

If you include the `{language}` placeholder explicitly, you must enable language mapping and enter at least 1 language to save your connection. If you don’t include the placeholder, you can still enable language mapping and add languages.

Root paths can point only to HTML. They can’t point to JPG files.
