---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba69cfd9eec9d1aeb8397fa7e2443653506ee62b601735da28d768debae8ad98
title: Create a Scratch Org Based on an Org Shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/shape/sfdx-dev-shape-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f4f25dbdfb1b330be0e3f38e1d79b3cfe159c17cf55c31750846ec08a6d6bfe
products:
  - Salesforce Platform
---

# Create a Scratch Org Based on an Org Shape

We know it’s not easy to build a scratch org definition that mirrors the features and settings in your production org. With Org Shape for Scratch Orgs, you can leave building the scratch org definition to us. After you capture the org’s shape, you can spin up scratch orgs based on it.

**Available in:** Developer, Group, Professional, Unlimited, and Enterprise editions. The scratch org created from the org shape is the same edition as the source org.

**Not available in:** Scratch orgs and sandboxes

## What’s Included in Org Shape?

Features, Metadata API settings, edition, limits, and licenses determine what we refer to as an org’s shape. For further clarification, org shape includes:

- Metadata API settings with `boolean` fields.
- Licenses associated with installed packages, but not the packages themselves. To use the associated package, install it in the scratch org created from the org shape.

**note:** Some features aren’t captured when the org shape is created. However, you can add the features manually to the scratch org definition file. See [Troubleshoot Org Shape](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-limitations.md) for details.

## What’s Not Included in Org Shape?

- Metadata API settings with `integer` or `string` fields. However, you can manually add non-Boolean settings or other settings not included in the source org to your scratch org definition. See [Scratch Org Definition for Org Shape](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-scratch-def.md) for examples.
- Metadata types
- Data

## Org Shapes Are Specific to a Release

Scratch org shapes are associated with a specific Salesforce release. Be sure to recreate the org shape after the source org is upgraded to the new Salesforce release. During a Salesforce major release transition, your Dev Hub org and source org can be on different release versions. See [Scratch Org Definition for Org Shape](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-scratch-def.md) for options during the transition period.

## Can I See the Org Shape File?

Org shapes are internal system files and aren’t viewable.

- **[Enable Org Shape for Scratch Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-enable-org-shape.md)**


    Enable Org Shape for Scratch Orgs in the org whose shape you want to capture (source org).

- **[Org Shape Permissions](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-permissions.md)**


    A Salesforce admin for the Dev Hub org must assign permissions to users who plan to create org shapes, or create scratch orgs based on an org shape. If you already have a permission set for Salesforce DX users, you can update it to include access.

- **[Create and Manage Org Shapes](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-create-shape.md)**


    Create an org shape to mimic the baseline setup (features, limits, edition, and Metadata API settings) of a source org without the extraneous data and metadata. If the features, settings, or licenses of that org change, you can capture those updates by recreating the org shape. You can have only one active org shape at a time. Org shapes are internal system files and aren’t viewable.

- **[Scratch Org Definition for Org Shape](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-scratch-def.md)**


    During org shape creation, we capture the features, settings, edition, licenses, and limits of the specified source org. This way, you don’t have to manually include these items in the scratch org definition file. You can create a scratch org based solely on the source org shape. Or you can add more features and settings in the scratch org definition file to include functionality not present in the source org.

- **[Troubleshoot Org Shape](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-limitations.md)**


    Here are some issues you can encounter when using Org Shape for Scratch Orgs.

**See Also**

- [_Metadata API Developer Guide_: Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm)
