---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e35a1cc6c4bb5a37dc93de5eafbc89fd2a646bcfc7507673eeda3e4c9f4e111
title: Troubleshoot Data Merge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_data_merge.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_data_merge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83d6160dbf582f9591fcc68557e522c2842cbbf31a106b67ee21820cb0a63b0f
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Data Merge

For iOS applications upgraded from SDK versions 7.x to versions up to 8.0.6, the previous v7.x tags and attributes are retained on the device but not sent to the server. If an application doesn’t reset or regenerate tags and attributes, the device sends empty tags and attributes to the system.

The following sections walk through the requirements for merging datasets successfully.

- [Upgrade the SDK](#upgrade-the-sdk)
- [Merge data](#merge-data-optional) (Optional)
  - [Merge data automatically](#automatic-merging)
  - [Merge data manually](#manual-merging)
- [Retry data merge](#retry-data-merge)

## Upgrade the SDK

Using SPM, upgrade to the latest version of the SDK for iOS and SFMCSDK for iOS.

### Swift Compilation Error

You may encounter a build failure if the Swift compiler version used to build the SDK doesn't match the version used by your current Xcode toolchain.

The build fails with this error:

```
X86_64-apple-ios-simulator.private.swiftinterface

failed to build module 'PushFeatureSDK'; this SDK is not supported by the compiler (the SDK is built with 'Apple Swift version 6.1.2...', while this compiler is 'Apple Swift version 6.2.3...'). Please select a toolchain which matches the SDK.

'PushFeatureProtocol' is unavailable: cannot find Swift declaration for this protocol.
```

To resolve this issue, follow these steps to reset your environment:

1. Clear Derived Data.
2. Remove the SDK dependencies from your project and then add them back again.
3. Clean and Run.

## Merge Data (Optional)

The merging tool offers two options to merge attributes and tags: automatic merging and manual merging. In some scenarios, you can choose to defer or avoid merging the datasets. The merging tool defaults to an "opted out" state if you don’t implement either of the merging methods. In the opted out state, tags and attributes aren’t merged from the version 7.x dataset to your current application’s dataset.

### Automatic Merging

The automatic merging option attempts to merge old data into the current dataset, with the current data taking precedence over data within the version 7.x dataset.

The following tables illustrate how automatic merging behaves and how data is merged.

**note:** in this tables, key\:value pairs are denoted using `:` as the separator.

**Attributes**

| Prior Dataset | Current Dataset | Merge Result |
| ------------- | --------------- | ------------ |
| A\:B          | empty           | A\:B         |
| empty         | A\:B            | A\:B         |
| A\:B, C\:D    | A\:E            | A\:E, C\:D   |
| A\:B          | A\: cleared     | A\: cleared  |

**Tags**

| Prior Dataset | Current Dataset | Merge Result  |
| ------------- | --------------- | ------------- |
| SHIRTS        | empty           | SHIRTS        |
| empty         | PANTS           | PANTS         |
| SHIRTS        | PANTS           | SHIRTS, PANTS |
| SHIRTS        | SHIRTS, PANTS   | SHIRTS, PANTS |

The following code snippets show you how to configure the SDK to attempt an automatic merge.

**note:** To ensure the completion callback passed into `setAutoMergePolicy` is set before SDK initialization, place the following code snippets before SDK initialization.

```
SFMCSdk.setAutoMergePolicy { isMergeSucces in
    if(!isMergeSuccess) {
        // ...
    }
}
```

```
[SFMCSdk setAutoMergePolicyOnCompletion:^(BOOL isMergeSuccess) {
    if(!isMergeSuccess) {
        // ...
    }
}];
```

### Manual Merging

The manual merge option enables you to receive both the prior data and the current data in a callback, providing the opportunity to choose what data ultimately ends up in the final dataset.

You can decide what attributes and tags are set in the current dataset. However, to set attributes and tags accordingly, you must retain the data until the SDK is initialized.

**important:** Access to the tags and attributes for versions 7.x and 8.x is provided before SDK initialization.

#### Swift

```
class ExampleDelegate: UIResponder, UIApplicationDelegate {

    var setTagsAndAttributes: (() -> ())? = nil

    // ...
}

// ...
SFMCSdk.setManualMergePolicy(withHandler: {(v8, v9) in

    self.setTags = {
        let tags: [String] = // e.g. v9["tags"]
        MarketingCloudSdk.requestSdk { mc in
            mc?.addTags(tags)
        }
    }
}

private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
    // ...
    if moduleStatus.initStatus == .success {
        // Handle successful initialization for each module
        switch moduleStatus.moduleName {
        case .engagement:
            self.setTags?()
            // Handle successful initialization for Marketing cloud module
        }
    }
    // ...
}

// ...

SFMCSdk.initializeSdk(configBuilder.build(), completion: completionHandler)
```

```
class ExampleDelegate: UIResponder, UIApplicationDelegate {

    var setTagsAndAttributes: (() -> ())? = nil

    // ...
}

// ...
SFMCSdk.setManualMergePolicy(withHandler: {(v7, v8) in

    self.setTagsAndAttributes = {
        let attributes: [String:String] = // e.g. v8["attributes"] as! [String : String]
        SFMCSdk.identity.setProfileAttributes([ModuleName.push : attributes])

        let tags: [String] = // e.g. v8["tags"]
        SFMCSdk.requestPushSdk { mp in
            mp.addTags(tags)
        }
    }
}

// ...

let completionHandler: (OperationResult) -> () = { result in
    // ...
    if result == .success {
        // ...
        if (SFMCSdk.mp.getStatus() == .operational) {
            self.setTagsAndAttributes?()
        }
        // ...
    }
}

// ...

SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: configuration, onCompletion: completionHandler).build())
```

#### Objective C

```
@interface ExampleDelegate : UIResponder <UIApplicationDelegate>

@property (nonatomic, copy) void (^setTags)(void);

// ...

[SFMCSdk setManualMergePolicyWithHandler:^(NSDictionary * _Nonnull v8, NSDictionary * _Nonnull v9) {
    self.setTags = ^{

        NSArray *tags = // e.g. v9[@"tags"];
        [SFMarketingCloudSdk requestSdk:^(id<MarketingCloudSdkInterface> _Nonnull mp) {
          [mp addTags: tags];
        }];
    }
}];

// MARK: - SDK Initialization Completion Handler

- (void)handleSDKInitializationCompletion:(NSArray<SFMCModuleInitStatus *> *)status {
    // ...
        if (moduleStatus.initStatus == SFMCSdkOperationResultSuccess) {
            switch (moduleStatus.moduleName) {
                case SFMCSdkModuleNameEngagement:
                    if (self.setTags != nil) {
                        [self setTags];
                    }
                    break;
            }
        }
    // ...

SFMCSdkConfigBuilder *configBuilder = [[SFMCSdkConfigBuilder alloc] init];
configBuilder = [configBuilder setEngagementWithConfig:pushConfig];
[SFMCSdk initializeSdk:[configBuilder build] completion:^(NSArray<SFMCModuleInitStatus *> * _Nonnull status) {
    // Handle completion
    [self handleSDKInitializationCompletion:status];
}];
```

```
@interface ExampleDelegate : UIResponder <UIApplicationDelegate>

@property (nonatomic, copy) void (^setTagsAndAttributes)(void);

// ...

[SFMCSdk setManualMergePolicyWithHandler:^(NSDictionary * _Nonnull v7, NSDictionary * _Nonnull v8) {
    self.setTagsAndAttributes = ^{
        NSDictionary *attributes = // e.g. v8[@"attributes"];
        [[SFMCSdk identity] setProfileAttributes:attributes];

        NSArray *tags = // e.g. v8[@"tags"];
        [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
          [mp addTags: tags];
        }];
    }
}];

// ...

void (^completionHandler)(OperationResult) = ^(OperationResult result) {
   switch(result) {
       case OperationResultSuccess:
            // ...
            if ([[SFMCSdk mp] getStatus] == ModuleStatusOperational) {
                if (self.setTagsAndAttributes != nil) {
                    [self setTagsAndAttributes];
                }
            }
           // ...

           break;
       // ...
   }
}

SFMCSdkConfigBuilder *configBuilder = [[SFMCSdkConfigBuilder alloc] init];
configBuilder = [configBuilder setPushWithConfig:pushConfig onCompletion:completionHandler];
[SFMCSdk initializeSdk:[configBuilder build]];
```

## Retry Data Merge

If you must run the merge tool again, you can attempt the merge multiple times.

Reattempting merges doesn’t roll back the current dataset but enables you to regain access to the data within the old version 7.x dataset.

```
let appId = // your app ID
let resetSuccess: Bool = SFMCSdk.resetDataPolicy(appId: appId)
if (resetSuccess) {
    print("reset succeeded")
}
```

```
NSString *appId = // your app ID
BOOL resetSuccess = [SFMCSdk resetDataPolicyWithAppId:appId];
if(resetSuccess) {
    NSLog(@"reset succeeded");
}
```
