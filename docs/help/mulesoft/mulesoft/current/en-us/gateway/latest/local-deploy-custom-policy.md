---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ca7879e252ad6dc2d72342d485b5bed3174c1ef1ecfef6fb9029d75405441516
title: Deploying a Custom Policy for Omni Gateway in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/local-deploy-custom-policy.md
canonical_url: https://docs.mulesoft.com/gateway/latest/local-deploy-custom-policy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d50a9c5251b93952ea6b53cbef8a009a647767ae80a5edbe472ed2c7b74f7a4
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Deploying a Custom Policy for Omni Gateway in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**New Feature Available**: This product feature is outdated and is only provided for existing custom
policies. To create new custom policies, use the
[Omni Gateway Policy Development Kit (PDK)](https://docs.mulesoft.com/pdk/latest/policies-pdk-overview).

You can implement custom policies via WebAssembly (WASM) extensions that run on Envoy as custom
filters. The following steps demonstrate deploying and applying a custom filter (policy) to an API
running in Local Mode:

1.  Create a configuration YAML file.

2.  Save the file in the Omni Gateway configuration directory.

3.  Create the extension definition.

4.  Encode the custom policy WASM implementation using `base64`.

5.  Link the extension definition to the custom policy WASM binary implementation.

6.  Link the custom policy to an API instance.

7.  Apply the resources to the Omni Gateway instance.

## Before You Begin

Before getting started, ensure that you have:

- Omni Gateway installed and running in Local Mode. See [Downloading Omni Gateway](https://docs.mulesoft.com/gateway/latest/install) for more
  information about installing and running the gateway.

- Your upstream service URL. See
  [Publishing a Simple API Instance in Local Mode](https://docs.mulesoft.com/gateway/latest/local-publish-simple-api) for an example.

- A custom policy implemented and compiled. See
  [Implement an Omni Gateway Custom Policy in Rust](https://docs.mulesoft.com/gateway/latest/policies-custom-implement-rust).

## Deploy a Custom Policy

1.  Create a configuration file called `custom-policy-example.yaml`.

2.  Save the file in the Omni Gateway configuration directory. For example:

    - `/etc/mulesoft/flex-gateway/conf.d/policies`

3.  Create the extension definition.

    Copy and paste the following YAML snippet into the new configuration file. The YAML defines the
    configuration and metadata properties for the custom policy:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: Extension
    metadata:
      name: custom-local-example-definition
    spec:
      extends:
        - name: extension-authentication
        - name: extension-definition
      properties:
        secret-value:
          type: string
      required:
        - secret-value
    ```

    - The `metadata.name` value contains the extension name.

    - The `Extension` inherits properties from other defined extensions. For example, `spec.extends`
      specifies that the extension is an `extension-definition`, and that it belongs in the
      `authentication` category (`extension-authentication`).

    - The `spec.properties` values define properties that configure the custom policy instance.

    - The `spec.required` value specifies the required properties.

4.  Encode the custom policy WASM binary implementation using `base64`.

    Encode the custom policy WASM binary implementation by executing the following command:

    ```ssh
    base64 <your-custom-policy-name>.wasm | tr -d '\n\r' > policy
    ```

    The command sends the encoded data to a file called `policy`. In the next step, substitute
    `<WASM_BINARY_IN_BASE64>` with this encoded data.

    > [!NOTE] If you compiled the policy using a target of `wasm32-unknown-unknown`, locate the
    > binary in `./target/wasm32-unknown-unknown/release`.
    >
    > If you compiled the policy using a target of `wasm32-wasi`, locate the binary in
    > `./target/wasm32-wasi/release`.

5.  Link the extension definition to the custom policy WASM binary implementation.

    In `custom-policy-example.yaml`, define another resource that contains the policy
    implementation:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: Extension
    metadata:
      name: custom-local-example-flex
    spec:
      extends:
        - name: custom-local-example-definition
        - name: envoy-filter
        - name: proxy-wasm-filter
      properties:
        rootId:
          type: string
          default: main
        implementation:
          type: string
          default: base64://<WASM_BINARY_IN_BASE64>
    ```

    - The `metadata.name` value contains the policy name, which must be different from the name
      specified in the definition.

    - The `spec.extends` value specifies the resource definition to inherit from. For example,
      `custom-local-example-definition` is the resource previously defined.

    - Substitute the `<WASM_BINARY_IN_BASE64>` value of `spec.properties.implementation.default`
      with the `base64` encoded WASM binary data, generated previously.

      > [!NOTE] You can include the policy definition and implementation in the same `Extension`
      > resource, but this generates a tighter coupling between them. It is therefore recommended to
      > separate the two into different resources.

6.  Link the custom policy to an API instance.

    In `custom-policy-example.yaml`, define another resource that links the policy to an API
    instance:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: PolicyBinding
    metadata:
      name: custom-local-example
    spec:
      targetRef:
        kind: ApiInstance
        name: ingress-http
      policyRef:
        kind: Extension
        name: custom-local-example-flex
      config:
        secret-value: "an-example-value"
    ```

    - The `metadata.name` value contains the custom policy instance name.

    - The `spec.targetRef.name` value contains the name of the API instance on which to apply the
      custom policy. The API instance must already have been defined and applied.

    - The `spec.policyRef.name` value contains the custom policy implementation to apply.

    - The `spec.config` value contains policy configuration data.

7.  Apply the resources to the Omni Gateway instance.

    The complete `custom-policy-example.yaml` file now contains the following:

    ```yaml
    ---
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: Extension
    metadata:
      name: custom-local-example-definition
    spec:
      extends:
        - name: extension-authentication
        - name: extension-definition
      properties:
        secret-value:
          type: string
      required:
        - secret-value
    ---
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: Extension
    metadata:
      name: custom-local-example-flex
    spec:
      extends:
        - name: custom-local-example-definition
        - name: envoy-filter
        - name: proxy-wasm-filter
      properties:
        rootId:
          type: string
          default: main
        implementation:
          type: string
          default: base64://<WASM_BINARY_IN_BASE64>
    ---
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: PolicyBinding
    metadata:
      name: custom-local-example
    spec:
      targetRef:
        kind: ApiInstance
        name: ingress-http
      policyRef:
        kind: Extension
        name: custom-local-example-flex
      config:
        secret-value: "an-example-value"
    ```

    Save the file in the Omni Gateway configuration directory. For example:

    - `/etc/mulesoft/flex-gateway/conf.d/policies`

A custom policy now applies to an API instance called `ingress-http`.

## See Also

- [Implement an Omni Gateway Custom Policy in Rust](https://docs.mulesoft.com/gateway/latest/policies-custom-implement-rust)

- [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/latest/local-configuration-reference-guide)
