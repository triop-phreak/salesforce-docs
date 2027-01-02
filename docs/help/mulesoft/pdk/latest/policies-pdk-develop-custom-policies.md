---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.11
is-latest-version: true
---

# Developing Custom Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After installing the [Prerequisites](policies-pdk-prerequisites), you can develop custom policies by
using Omni Gateway Policy Development Kit (PDK).

The custom policy lifecycle consists of all the steps of developing a custom policy that occur in
PDK. The following steps do not include steps that occur outside of PDK, such as
[applying a policy](policies-pdk-apply-policies), which is the same for all Omni Gateway policies.

After you [create a new project](policies-pdk-create-project), you might iteratively complete some
steps. For example, while writing the policy’s source code, you might need to return to
[add additional parameters](policies-pdk-create-schema-definition), or you might need to recompile
the policy after debugging the source code.

To create a custom policy with PDK, follow these steps:

1.  [Create a new project](policies-pdk-create-project-overview).

2.  [Define a schema definition](policies-pdk-create-schema-definition).

    Modify the `definition/gcl.yaml` file to define metadata and configuration parameters for your
    custom policy.

3.  [Configure custom policy features in Rust](policies-pdk-configure-features).

    Use the rust code examples to implement your custom logic in the `src/lib.rs` file.

4.  [Compile your custom policy](policies-pdk-compile-policies).

    Compiling your policy creates the `WebAssembly` binary file and configuration files necessary to
    upload your policy to Exchange and deploy it to an Omni Gateway.

5.  [Test and debug your policy](policies-pdk-test-debug-overview).

    Use [pdk-unit](policies-pdk-unit) for fast unit tests,
    [the PDK debugging playground](policies-pdk-debug-local) for interactive checks with Omni
    Gateway in Local Mode in Docker, and [integration tests](policies-pdk-integration-tests) to
    guard against regressions with your services and gateway configuration.

6.  [Publish your policy on Exchange](policies-pdk-publish-policies-overview).

    Publish your policy on Exchange to distribute a development version of your policy for testing
    with your Omni Gateway configuration and to release production-ready policies. To deploy a
    policy to Omni Gateway, see step seven.

7.  Deploy your custom policy to a production environment by
    [applying it to an API instance](policies-pdk-apply-policies) deployed on Omni Gateway.

8.  Configure a new version of this API instance by returning to step two.
