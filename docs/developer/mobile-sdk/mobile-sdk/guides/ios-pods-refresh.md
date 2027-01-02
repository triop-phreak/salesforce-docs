---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95c7b79cc1a04d7a6b34e70a09d15b47a998254ac35d1ea4de7b9ff3216b5a6c
title: Refreshing Mobile SDK Pods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-pods-refresh.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-pods-refresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdb8ce02931c2181ca772451ceb7aa6e275f9be44219c5f9bb231f1401af365d
products:
  - Mobile App
---
# Refreshing Mobile SDK Pods

CocoaPods caches its pods in repos stored locally on your machine. If the pod repo gets out of sync with forceios, you can manually update it.

When forceios creates a native app, it prints a list of installed pods and their versions. For example:

```nolang
Installing SalesforceSDKCore (8.0.0)
Installing SalesforceAnalytics (8.0.0)
Installing SmartStore (8.0.0)
Installing MobileSync (8.0.0)
```

You can compare these versions to your forceios version by typing:

```nolang
forceios version
```

If the reported pod versions are older than your forceios version, run the following commands in the Terminal window:

```nolang
  pod repo remove forcedotcom
pod setup
```

After setup completes, recreate your app with `forceios create`.
