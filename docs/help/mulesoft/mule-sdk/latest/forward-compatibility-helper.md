---
product: Mule SDK
version: 1.13
is-latest-version: true
---

# Accessing New Features from Legacy Modules

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The `ForwardCompatibilityHelper` interface enables modules using legacy
`org.mule.runtime.extension.api` types to access features normally exposed as implicit parameters,
such as distributed tracing, without breaking compatibility with earlier Mule runtime versions. For
new modules built entirely with `org.mule.sdk.api`, consume these features directly through implicit
parameters instead.

`ForwardCompatibilityHelper` is defined in the `org.mule.sdk:mule-sdk-compatibility-api` artifact,
in the `org.mule.sdk.compatibility.api.utils` package. This artifact supports both the legacy
`org.mule.runtime.extension.api` types and the new `org.mule.sdk.api` types, which allows
translations between them.

## Use the Compatibility Helper

Use `ForwardCompatibilityHelper` if:

- Your module uses legacy `org.mule.runtime.extension.api` types

- You want to add support for new features (like distributed tracing) without forcing users to
  upgrade their Mule Runtime

- You need to bridge between legacy API types and new SDK API types

### Inject ForwardCompatibilityHelper

To use `ForwardCompatibilityHelper`, inject it as an `Optional` in your component:

```java
import org.mule.sdk.compatibility.api.utils.ForwardCompatibilityHelper;
import javax.inject.Inject;
import java.util.Optional;

public class MyOperations {

  @Inject
  private Optional<ForwardCompatibilityHelper> forwardCompatibilityHelper;

  public void myOperation(CorrelationInfo correlationInfo) {
    if (forwardCompatibilityHelper.isPresent()) {
      // Use the helper on Mule 4.5.0+
      DistributedTraceContextManager traceManager =
          forwardCompatibilityHelper.get().getDistributedTraceContextManager(correlationInfo);
      // Use traceManager...
    } else {
      // Fallback for older runtimes where the helper is not available
    }
  }
}
```

The `Optional` field contains an instance on Mule 4.5.0 and later. On earlier Mule runtime versions,
the `Optional` field is empty.

## Available Methods

`ForwardCompatibilityHelper` provides the following methods to access the
`DistributedTraceContextManager` for distributed tracing:

<table><colgroup><col> <col></colgroup><thead><tr><th>Method</th><th>Usage</th></tr></thead><tbody><tr><td><div><div><p><code>getDistributedTraceContextManager(CorrelationInfo correlationInfo)</code></p></div></div></td><td><div><div><p>For use in operations. Accepts the legacy <code>org.mule.runtime.extension.api.runtime.parameter.CorrelationInfo</code> parameter type.</p></div></div></td></tr><tr><td><div><div><p><code>getDistributedTraceContextManager(org.mule.sdk.api.runtime.parameter.CorrelationInfo correlationInfo)</code></p></div></div></td><td><div><div><p>For use in operations. Accepts the new SDK API <code>CorrelationInfo</code> parameter type.</p></div></div></td></tr><tr><td><div><div><p><code>getDistributedTraceContextManager(SourceCallbackContext sourceCallbackContext)</code></p></div></div></td><td><div><div><p>For use in sources.</p></div></div></td></tr></tbody></table>

## See Also

- [Forward Compatibility Patterns](forward-compatibility-patterns)

- [Implicit Parameters](forward-compatibility-implicit-params)

- [SDK Forward Compatibility](forward-compatibility)
