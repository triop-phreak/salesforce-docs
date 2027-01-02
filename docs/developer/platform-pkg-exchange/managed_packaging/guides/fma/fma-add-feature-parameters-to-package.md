---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4d523856c40e642c35889d1d8522f45c1c62d3b146b83053054dbab6fca2efa
title: Add Feature Parameters to Your Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/fma-add-feature-parameters-to-package.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/fma-add-feature-parameters-to-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4a9c0a8bed0d9d283d6ac5d1fdb68b1941844604ed5a859e82680961f242cf
products:
  - AppExchange
---

# Add Feature Parameters to Your Managed Package

After you’ve created some feature parameters, you can add them to a managed package as components and reference them in your code. Feature parameters aren’t available in unmanaged packages.

A package can include up to 200 feature parameters.

Complete these steps in your packaging org.

1.  From Setup, enter `Packages` in the Quick Find box, then select **Packages**.

2.  In the Packages section, in the Package Name column, select your managed package.

3.  On the Components tab, click **Add**.

4.  From the Component Type dropdown, select **Feature Parameter Boolean**, **Feature Parameter Date**, or **Feature Parameter Integer**.

5.  Select your feature parameter, and then click **Add to Package**.
