---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abb6fe83c1cd3ae079e25825d66f0adb8aa107bd14096acfc181f3b571623c49
title: Create Feature Parameters in Your Packaging Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/fma-create-feature-parameters.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/fma-create-feature-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d22650666c2117cdbe6a87c00c628ff0be8e0ce96f34b9e642cae1b2554898d
products:
  - AppExchange
---

# Create Feature Parameters in Your Packaging Org

Create a feature parameter in your packaging org, and set its type, default value, and data flow direction.

1.  From Setup, enter `Package Manager` in the Quick Find box, then select **Package Manager**.

2.  In the Packages section, in the Package Name column, select your managed package.

3.  On the Feature Parameters tab, click **New Boolean**, **New Integer**, or **New Date**.

    If the Feature Parameters tab isn’t visible, log a case with Salesforce Partner Support.

4.  Give your feature parameter a developer name that meets the standard criteria for developer names. The name must be unique in your org. It can contain only alphanumeric characters and underscores, and must begin with a letter. It can’t include spaces, end with an underscore, nor contain two consecutive underscores.

5.  Give the feature parameter a label.

6.  Set a default value for the feature parameter. If you’re creating a Feature Parameter Boolean, you see only a checkbox for Default Value. If you want your default value to be `true`, select this checkbox. Integer values can’t exceed nine digits.

7.  Set a data flow direction. To use this feature parameter to control behavior in your subscriber’s org, select **LMO to Subscriber**. To collect activation metrics from your subscriber, select **Subscriber to LMO**. Note: After the feature parameter is included in a promoted and released package version, the data flow direction can't be changed.

8.  Click **Save**.
