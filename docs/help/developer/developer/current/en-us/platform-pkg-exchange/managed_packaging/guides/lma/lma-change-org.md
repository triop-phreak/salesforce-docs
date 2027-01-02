---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d39de19374feb9d497769f22147d53462d057622e1137104b104dfc4a41be2d
title: Move the License Management App to Another Salesforce Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-change-org.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-change-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe8c6605fc8dd9fc703b7986494147d8f15d908fa8b13cbc601902317c903fd
products:
  - AppExchange
---

# Move the License Management App to Another Salesforce Org

You can move an LMA to a different org, but your package and license records don’t automatically move with it. You must manually relink your packages and refresh the licenses.

## Before You Begin

| User Permissions Needed                      |                               |
| -------------------------------------------- | ----------------------------- |
| To install packages:                         | Download AppExchange Packages |
| To manage licenses in the Partner Community: | Manage Listings               |

It’s not possible to have Slack or the Declarative Lookup Rollup Summary (DLRS) package installed in the same org as the LMA. If the org in which you plan to install the LMA has either Slack or the DLRS package installed, uninstall them before you install the LMA. Alternatively, install the LMA in a different org.

1.  To remove the association between the LMA and the org where it’s currently installed, log a case with [Salesforce Partner Support](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_integrationproviderdef.htm).

2.  [Install the LMA in the new org](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-install-app.md).

3.  [Associate your packages with the new org](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-associate-package.md).

4.  [Refresh licenses for your packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-refresh-licenses.md).
