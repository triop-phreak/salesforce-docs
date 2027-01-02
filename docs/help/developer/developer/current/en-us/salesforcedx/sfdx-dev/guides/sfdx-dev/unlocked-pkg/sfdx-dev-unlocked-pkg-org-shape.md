---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1802a22aa4eb3d345f63981e7bab0244c9e808a197b177a106c6140affc5efd8
title: Simplify Unlocked Package Development by Creating and Specifying an Org Shape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-org-shape.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-org-shape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd9b8503e03a1f7fda6537ef38157a6eda2fb298f60e5d0722d2600e5dd0e3f
products:
  - Salesforce Platform
---

# Simplify Unlocked Package Development by Creating and Specifying an Org Shape

If your package’s metadata depends on a complex set of features, settings, or licenses, it can be difficult to declaratively specify these dependencies in a scratch org definition file. Instead, create an org shape of your production org, or another development org, and specify that source org’s ID in your scratch org definition file. During package creation, we mimic the source org’s environment when we build and validate your package’s metadata.

Before using this feature, get familiar with how [Org Shape for Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_shape_intro.htm) works.

Then [enable the scratch org setting](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_shape_enable_org_shape.htm) in your source org, [generate the org shape](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_shape_create_shape.htm), and edit your scratch org definition file to include the org name and 15-character source org ID.

```nolang
{
  "orgName": "Acme",
  "sourceOrg": "00DB1230400Ifx5"
}
```
