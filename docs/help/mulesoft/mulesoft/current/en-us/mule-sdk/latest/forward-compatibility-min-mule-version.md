---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc629bbebc43eeb5172d3fbc06f317b9c359ac19c4d0f456398fa41b24cd5284
title: Working with Minimum Mule Versions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/forward-compatibility-min-mule-version.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility-min-mule-version
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 94c1d56464703d9811987a007eee1551914850caecd81a1cbe0d7fe564a5970c
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: mule, sdk, forward compatibility, minMuleVersion, MinMuleVersion annotation
---

# Working with Minimum Mule Versions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

With forward compatibility, each component in your module (operations, sources, configurations, and
connection providers) has its own Minimum Mule Version. The SDK determines these versions
automatically based on API usage, and you can control them when needed.

## Automatic Calculation

The SDK tooling automatically calculates the minimum Mule version for each component based on the
APIs it uses. When a component interacts with an SDK API (annotations, interfaces, classes), it
inherits the minimum Mule version requirement of that API.

For example, if an operation uses an annotation that requires Mule 4.12.0, the operation’s minimum
Mule version is automatically set to 4.12.0.

This calculation considers:

- Annotations applied to the component class, fields, and methods

- Interfaces implemented by the component

- Types used in method parameters and return values

- Superclasses extended by the component

The final minimum Mule version for a component is the highest version required by any of the APIs it
uses.

## Baseline Minimum Mule Version

The baseline minimum Mule version is set via the `min.mule.version` property in your `pom.xml` file.
When you
[create a new module with the Maven archetype](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility#create-module-archetype)), this
property defaults to `4.11.0`. Components can’t have a minimum Mule version lower than the baseline
value.

### Example: Component-Level Versions

This diagram shows how the SDK tooling calculates minimum Mule versions per component:

Module: my-connector ├── Baseline (min.mule.version): 4.11.0 │ ├── listFiles operation │ └── Uses:
@Parameter, StreamingHelper │ └── Calculated MMV: 4.11.0 (baseline) │ ├── uploadFile operation │ └──
Uses: @Parameter, StreamingHelper, NewUploadFeature (requires 4.12.0) │ └── Calculated MMV: 4.12.0 │
└── streamWithCheckpoint operation └── Uses: @Parameter, CheckpointHelper (requires 4.13.0) └──
Calculated MMV: 4.13.0

In this example:

- All three operations are part of the same module release

- `listFiles` works on Mule 4.11.0 and later (the baseline)

- `uploadFile` works on Mule 4.12.0 and later

- `streamWithCheckpoint` works on Mule 4.13.0 and later

- The module’s minimum Mule version is 4.11.0 (the lowest among all components)

Application developers targeting Mule 4.11.0 see only `listFiles`. Those on 4.12.0 see `listFiles`
and `uploadFile`. Those on 4.13.0 see all three operations.

### Module-Level Minimum Mule Version

While each component has its own Minimum Mule Version, the module as a whole also has one. The
module’s minimum Mule version is the lowest version required by any of its components, or the
baseline if specified. In the [Component-Level Versions example](#example-component-level-version),
the module’s minimum Mule version is 4.11.0 because that is the lowest version required by any of
its components (`listFiles`).

## Verify a Feature’s Minimum Mule Version

Each API in the `org.mule.sdk.api` package is annotated with `@MinMuleVersion`, indicating the
minimum runtime version required for that feature. Check this annotation in the source code to
understand the version requirements before using an API.

For example, if you see `@MinMuleVersion("4.12.0")` on an annotation, any component using that
annotation requires at least Mule 4.12.0.

## Set Version Requirements With @MinMuleVersion

While the SDK calculates Minimum Mule Versions automatically, you can use the `@MinMuleVersion`
annotation to explicitly set a higher version for your components.

```java
import org.mule.sdk.api.annotation.MinMuleVersion;

@MinMuleVersion("4.12.0")
public class AdvancedOperations {

  public void newFeatureOperation() {
    // This operation requires Mule 4.12.0 or later
  }
}
```

Use this annotation when you want to restrict a component to specific minimum Mule version even
though the component technically runs on earlier versions. Common reasons include:

- The component depends on runtime behavior changes not reflected in SDK APIs

- You want to limit initial availability while gathering feedback

- The component is designed to work alongside other features only available in later versions

You can’t use `@MinMuleVersion` to set a version lower than what the SDK calculates. If you try, the
calculated version takes precedence and a warning is logged during the build.

## How Minimum Mule Version Affects Visibility

The minimum Mule version for each component is stored in the Extension Model. Design-time tools,
like Anypoint Code Builder and Anypoint Studio, use this information to:

- Filter out components that require a higher Mule version than the application’s target Mule
  runtime version

- Display warnings when a component isn’t compatible with the selected Mule runtime version

As a result, application developers see only the components they can use with their target Mule
runtime version.

## See Also

- [Setting Up Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility-setup)

- [Controlling Version Propagation](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility-enforcement)

- [SDK Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility)
