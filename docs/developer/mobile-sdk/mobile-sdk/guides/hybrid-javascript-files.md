---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcfa7e539623c099e1283c2da662fa3054c2aa7eff6a488c6472ca1c4010c85b
title: JavaScript Files for Hybrid Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-javascript-files.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-javascript-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ded75a6b043f137b5418db1b8a43087991041c5222098862a49eedc3f9f10fe4
products:
  - Mobile App
---
# JavaScript Files for Hybrid Apps

## External Dependencies

Mobile SDK uses the following external dependencies for various features of hybrid apps.

| External JavaScript File | Description                  |
| ------------------------ | ---------------------------- |
| jquery.js                | Popular HTML utility library |
| underscore.js            | Mobile Sync support          |
| backbone.js              | Mobile Sync support          |

## Which JavaScript Files Do I Include?

Beginning with Mobile SDK 2.3, the Cordova utility copies the Cordova plug-in files your application needs to your project’s platform directories. You don’t need to add those files to your www/ folder.

Files that you include in your HTML code (with a \<script> tag> depend on the type of hybrid project. For each type described here, include all files in the list.

**For basic hybrid apps:**

- `cordova.js`

**To make REST API calls from a basic hybrid app:**

- `cordova.js`
- `force.js`

**To use Mobile Sync in a hybrid app:**

- `jquery.js`
- `underscore.js`
- `backbone.js`
- `cordova.js`
- `force.js`
- `mobilesync.js`
