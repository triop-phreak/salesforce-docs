---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1434f657242269f57dd0d1f12b185ad4c233b44c3d3fda1502c4ff70ea7f72dc
title: Tableau Extract API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a06d5a3883c796cc05558753720d0828b82ceb5b5df2b91b2292b7366a6284f
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Tableau Hyper API

You can use the Tableau Hyper API to create `.hyper` extract files (supported in Tableau 10.5 and later). Using the Hyper API you can build applications that can insert, read, update and delete data from those files.

- For more information about the Tableau Hyper API, see the [Hyper API documentation](https://help.tableau.com/current/api/hyper_api/en-us/).
- For more information about the `.hyper` format, see [Extract Upgrade to .hyper Format](https://help.tableau.com/current/public/desktop/en-us/extracting_upgrade.htm).

If you are using Tableau 10.5 and later, you can still use the [Upgrade from the Extract API 2.0 to the Hyper API](https://help.tableau.com/current/api/hyper_api/en-us/docs/hyper_api_upgrade.html) to create `.hyper` files. However, the Hyper API provides you more options for working with the extract files and offers improved performance.

The Hyper API runs on Windows, Linux, and macOS and supports multiple programming languages, including C++, Java, and Python, and .NET (C#).