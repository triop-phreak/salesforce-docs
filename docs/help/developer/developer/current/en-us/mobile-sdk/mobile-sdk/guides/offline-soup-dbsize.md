---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb5adee49427921119f761884e491747c649dd780f70045f98142c568a80acd7
title: Get the Database Size
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-dbsize.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-dbsize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0988ec22f31b56a2219681231cac07724133d481974191c642a354b14d749130
products:
  - Mobile App
---
# Get the Database Size

To query the amount of disk space consumed by the database, call the database size method.

## Hybrid Apps

In hybrid apps, call:

```javascript
navigator.smartstore.getDatabaseSize(successCallback, errorCallback);
```

The success callback supports a single parameter that contains the database size in bytes. For example:

```javascript
function(dbSize) { alert("db file size is:" + dbSize + " bytes"); }
```

## Android Native Apps

```java
public int getDatabaseSize ()
```

## iOS Native Apps

Objective-C:

```nolang
- (long)getDatabaseSize
```

In Swift, use the Objective-C method.
