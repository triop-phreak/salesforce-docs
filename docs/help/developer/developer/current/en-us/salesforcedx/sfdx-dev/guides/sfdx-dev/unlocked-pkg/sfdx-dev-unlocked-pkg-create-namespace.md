---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f8c75d36125129df82f4f6b92f50f2e887a97a511f8d16adfae7d0b0426fdcb
title: Create and Register Your Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-create-namespace.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-namespace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d014797d4c4e66d71d1b5dd8db1c8de532823cb6e94d9f5f1fc67bd7bf8fb6fa
products:
  - Salesforce Platform
---

# Create and Register Your Namespace

With unlocked packages, you can share a single namespace with multiple packages. Since sharing of code is much easier if your package shares the same namespace, we recommend that if use namepaces, you use a single namespace for your namespaced unlocked packages.

To create a namespace:

1.  Sign up for a new Developer Edition org.
2.  In Setup, enter `Package Manager` in the Quick Find box, and select **Package Manager**.
3.  In Namespace Settings, click **Edit**.
4.  Enter a namespace and select **Check Availability**.
5.  (Optional) Select a package to associate with this namespace , or select **None**, then click **Review**.
6.  Review your selections, and then click **Save**.

To register a namespace:

1.  To link the namespace that you created with your Dev Hub, use Namespace Registry. See [Link a Namespace to a Dev Hub for details](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm).
2.  In the sfdx-project.json file, specify your namespace using the namespace attribute. When you create a new unlocked package, the package is associated with the namespace specified in the sfdx-project.json file.
