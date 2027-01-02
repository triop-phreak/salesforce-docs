---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c6db4709473932b8fd77ba8e5a08ed9fd13418db34c5d31ae084f6f6157ff77
title: WDC Versions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/docs/wdc_library_versions.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_library_versions.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7b9429c4813a1e4631d621113c3fb53b009f882505f7137a62e1a5c2eea7e8f9
description: Documentation for the Tableau Web Data Connector
---
**Deprecated** - This repository will be removed with the Tableau 26.3 release.

The Web Data Connector 3.0 framework is deprecated and will not receive further updates. Migrate to the [REST API Connector on Tableau Exchange](https://exchange.tableau.com/products/1111)—built by Tableau, supports JSON and CSV over HTTP GET, Basic/Bearer/OAuth authentication, and runs on Tableau 2023.3 and later. Note: this connector is extract-only and requires a JDBC driver installation.

# WDC Versions

  

Every web data connector must include a reference to the Tableau WDC library. You can get the latest version of the WDC here:

```
https://connectors.tableau.com/libs/tableauwdc-2.4.latest.js
```

There is also a minified version available:

```
https://connectors.tableau.com/libs/tableauwdc-2.4.latest.min.js
```

The above URLs are the recommended ways of linking to the Tableau WDC and guarantee that you receive patch versions for the current minor version as we release them. If you prefer to opt out of receiving automatic patch versions, you can link directly to a specific patch version, for example:

```
https://connectors.tableau.com/libs/tableauwdc-2.1.1.js
https://connectors.tableau.com/libs/tableauwdc-2.1.1.min.js
```

## Compatibility with versions of Tableau

The following table displays which versions of the WDC are compatible with Tableau Desktop:

| WDC version | Tableau version |
| --- | --- |
| `tableauwdc-2.4.0` | 2021.1.2 or later |
| `tableauwdc-2.3.0` | 10.4 or later |
| `tableauwdc-2.2.0` | 10.2 or later |
| `tableauwdc-2.1.0` | 10.1 or later |
| `tableauwdc-2.0.2` | 10.0 and later |
| `tableauwdc-2.0.0` | 10.0 through 2019.2 |
| `tableauwdc-1.1.1` | 9.3 through 2019.2  
9.2.4 through 2019.2  
9.1.6 through 2019.2 |
| `tableauwdc-1.1.0` | 9.2.0 through 9.2.3  
9.1.0 through 9.1.5 |

In Tableau Desktop, if you try to open a connector that uses an incompatible version of the WDC, you might see an error like the following:

```
The version of Tableau that you are using cannot use the web data connector that you are trying to access.
The connector requires at least version 'x.x' of the web data connector API.
```

**Note:** This site is for version 2 of the WDC, and is only be compatible with Tableau 10.0 and later. Version 1 of the WDC is no longer supported.

If you are a developer, see [Upgrading from WDC Version 1.x](https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_upgrade) for information about migrating your WDC to version 2.