---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 677f27e973b70a92347dd7e6e2f1d65add829f40914081b72c5fe8d13eb8731d
title: Install and Set Up the Feature Management App in Your License Management Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/fma-install.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/fma-install.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d629e71a214d11396f847e2c9bd9d1847b9ee2c1d755be7a9e59fa86e23a235
products:
  - AppExchange
---

# Install and Set Up the Feature Management App in Your License Management Org

Install the FMA in your LMO. Then add the Feature Parameters tab to your default view, and adjust your page layout for licenses to display related lists for your feature parameters.

1.  To request access to the FMA, log a support case in the [Salesforce Partner Community](https://partners.salesforce.com). For product, specify **Partner Programs & Benefits**. For topic, specify **ISV Technology Request**. The FMA extends the License Management App, so be sure to install the LMA before requesting access to the FMA.

2.  To install the FMA, follow the instructions in your welcome email.

3.  Add the Feature Parameters tab to your default view. For details, see [Customize My Tabs](https://help.salesforce.com/articleView?id=user_userdisplay_tabs.htm) in Salesforce Help.

4.  Update your page layout for licenses.


    1.  Navigate to a license record’s detail page.

    2.  Click **Edit Layout**.

    3.  In the Related Lists section of the License Page Layout Editor, add these lists.

        -   Feature Parameter Booleans
        -   Feature Parameter Dates
        -   Feature Parameter Integers
    4.  For each related list, add these columns.

        -   Data Flow Direction
        -   Feature Parameter Name
        -   Full Name
        -   Master Label
        -   Value
