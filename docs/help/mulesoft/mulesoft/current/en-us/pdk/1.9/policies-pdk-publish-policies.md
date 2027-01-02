---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f214bd67a7f48c752a56e815e815ef6319072b43fc26a3c44920bcf2c4266ce
title: Publishing Unified-Model Policies to Exchange
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/1.9/policies-pdk-publish-policies.md
canonical_url: https://docs.mulesoft.com/pdk/1.9/policies-pdk-publish-policies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 27e558c7d4fd2b787397e3f61495abdc0f0035b25ba1e633283718f4e23412f8
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.9"
latest: false
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.9
---

# Publishing Unified-Model Policies to Exchange

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

During the custom policy development cycle, you can upload your policy to Exchange to create a new
Exchange asset to manage the policy’s version and to distribute it to other users. For more
information about Exchange, see [Anypoint Exchange Overview](https://docs.mulesoft.com/exchange/).

For custom policies running in Local Mode, it is not required to publish your policy to Exchange.
However, Exchange is a useful version control tool. It is your responsibility to distribute custom
policies for Local Mode use.

When uploading your policy to Exchange, you can choose to either:

- [Publish a Custom Policy](#publish)  
  Publish a policy if the policy version is still in development. This enables you to test and edit
  the policy version.

- [Release a Custom Policy](#release)  
  Release the policy to create a definitive version of the policy. After releasing the policy, you
  must create a new policy version to edit the policy.

Every time you publish or release a policy, you create a new `stable` asset in Exchange. For more
information about `stable` state assets, see
[Stable State Assets](https://docs.mulesoft.com/exchange/lifecycle#stablet-state).

After you upload your policy to Exchange, see
[Applying Custom Policies](https://docs.mulesoft.com/pdk/1.9/policies-pdk-apply-policies).

## Before You Begin

- Ensure that the Connected App you used to authenticate to the
  [Anypoint Platform CLI](https://docs.mulesoft.com/pdk/1.9/policies-pdk-prerequisites#cli) has the `Exchange Contributor` scope
  applied.

- [Compile your Policy](https://docs.mulesoft.com/pdk/1.9/policies-pdk-compile-policies).

## Publish a Custom Policy

To publish a custom policy, run the `make publish` command from the policy’s root folder:

```ssh
make publish
```

After publishing the asset, a new asset labeled `DEV` appears in Exchange:

![Policy appears in Exchange labeled DEV.](/mulesoft/current/en-us/pdk/1.9/_images/pdk-dev-asset.png)

The asset’s group ID, asset ID, and asset version (GAV) appear, similar to the following:

- **groupID**: `<organizationId>`

- **assetID**: `my-custom-policy-dev`

  When publishing a policy, `-dev` appears appended to the **assetID**.

- **version**: `1.0.0-20230618115723`

  When publishing a policy, a timestamp appears appended to the **version**.

Rerunning the publish command creates a new version of the policy asset with an updated timestamp.
Previously published policy versions are still available.

## Release a Custom Policy

To release a custom policy, run the `make release` command from the policy’s root folder:

```ssh
make release
```

Released policies are not labeled `DEV`. The asset’s GAV appears similar to the following:

- **groupID**: `<organizationId>`

- **assetID**: `my-custom-policy`

  Released policies do not have `-dev` appended to their **assetID**.

- **version**: `1.0.0`

  Released policies do not have a timestamp appended to their **assetID**.

After releasing the asset, rerunning the `make release` command results in a conflict error.

To begin working on the next version of your policy, update the version number in the `Cargo.toml`
file.

For example, if the latest version is `1.0.0`, update the `Cargo.toml` file as follows to begin
working on a minor release:

```toml
name = "my-custom-policy"
version = "1.1.0"
```

## See Also

- [Applying Custom Policies](https://docs.mulesoft.com/pdk/1.9/policies-pdk-apply-policies)

- [PDK Troubleshooting](https://docs.mulesoft.com/pdk/1.9/policies-pdk-troubleshooting)
