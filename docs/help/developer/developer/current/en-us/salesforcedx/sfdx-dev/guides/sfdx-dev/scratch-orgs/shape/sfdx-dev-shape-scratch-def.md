---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb1c61baa7f7cb10492a609523fce500521f6f096d10e387b21bd202214a998
title: Scratch Org Definition for Org Shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/shape/sfdx-dev-shape-scratch-def.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-scratch-def.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79741915ff8055c5134256e399cb9b5a0687aa56fa4f6e45029afe8b9d2e2b17
products:
  - Salesforce Platform
---

# Scratch Org Definition for Org Shape

During org shape creation, we capture the features, settings, edition, licenses, and limits of the specified source org. This way, you don’t have to manually include these items in the scratch org definition file. You can create a scratch org based solely on the source org shape. Or you can add more features and settings in the scratch org definition file to include functionality not present in the source org.

**important:** In the scratch org definition, indicate the 15-character `sourceOrg` instead of `edition`. The sourceOrg is the org ID for the org whose shape you created. Use only the first 15 characters rather than the full 18-character org ID.

## Simple Scratch Org Definition File

If your Dev Hub org, source org, and org shape are all on the same Salesforce version, you can use the simple scratch org definition.

```nolang
{
  "orgName": "Acme",
  "sourceOrg": "00DB1230400Ifx5"
}
```

## Scratch Org Definition File during Salesforce Release Transitions

During the Salesforce major release transition, your Dev Hub org and source org can be on different versions. If your Dev Hub org is on a different version than your source org, add the `release` option to your scratch org definition file to create scratch orgs using the org shape.

```nolang
{
  "orgName": "Acme",
  "sourceOrg": "00DB1230400Ifx5",
  "release": "previous"
}
```

| Source Org/Org Shape Version | Dev Hub Version | Supported Scratch Org Version | Release Option to Use in Scratch Org Definition File |
| ---------------------------- | --------------- | ----------------------------- | ---------------------------------------------------- |
| Current                      | Preview         | Current version only          | `"release": "previous"`                              |
| Preview                      | Current         | Preview version only          | `"release": "preview"`                               |

## Scratch Org Definition File for DevOps Center

If you create a scratch org based on an org shape with DevOps Center enabled, we still require that you add the DevOps Center feature and setting to the scratch org definition. We require that customers explicitly enable it for legal reasons as part of the DevOps Center terms and conditions.

```nolang
{
    "orgName": "Acme",
    "sourceOrg": "00DB1230400Ifx5",
    "features": ["DevOpsCenter"],
    "settings": {
        "devHubSettings": {
            "enableDevOpsCenterGA": true
            }
        }
    }
```

## Scratch Org Definition File with Other Features and Settings

To add features not captured by org shape, or to test features that your source org doesn't have, you can add more scratch org features and Metadata API settings. Settings refer to the Settings metadata type, not all metadata types.

```nolang
{
  "orgName": "Acme",
  "sourceOrg": "00DB1230000Ifx5",
  "features": ["Communities", "ServiceCloud", "Chatbot"],
  "settings": {
      "communitiesSettings": {
          "enableNetworksEnabled": true
      },
      "mobileSettings": {
          "enableS1EncryptedStoragePref2": true
      },
      "omniChannelSettings": {
          "enableOmniChannel": true
      },
      "caseSettings": {
          "systemUserEmail": "support@acme.com"
      }
  }
}
```

Next: [Create a scratch org](https://developer.salesforce.com/docs/platform/sfdx-dev/sfdx-dev-scratch-orgs-create.md) using the org shape scratch org definition file.

**See Also**

- [_Metadata API Developer Guide_: Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm)
