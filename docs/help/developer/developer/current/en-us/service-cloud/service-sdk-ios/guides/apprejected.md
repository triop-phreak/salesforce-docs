---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 567f6bd98c85ccc08be21096b6dd12bbc56bd11ad93d1e58f52e6e11ff389f29
title: My App Was Rejected
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/apprejected.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/apprejected.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 674deb942c23405b4e7f79c2ac01a6a07122e50b4b19bbbb2331aa2c49ef58e0
products:
  - Service Cloud
---

# My App Was Rejected

What to do when your app is rejected from the App Store.

- If you archive a framework and then export the archive using the Xcode command line tool (`xcodebuild`), you’ll get “Invalid Code Signing Entitlements” errors when you try to upload your app to the app store. This is a known issue with Apple’s tools. The workaround is to archive and export using Xcode’s user interface.
