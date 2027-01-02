---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fabad0e025e3db07585a09b8d4c12119f39df81ab7467270d9c5afe35b32fc96
title: Tableau Extract API
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7be3996445d235c8a4f2b465d3fc9df44192adfb91f619fcd9b0523cc18dd33c
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Tableau Hyper API

You can use the Tableau Hyper API to create `.hyper` extract files (supported in Tableau 10.5 and later). Using the Hyper API you can build applications that can insert, read, update and delete data from those files.

- For more information about the Tableau Hyper API, see the [Hyper API documentation](https://help.tableau.com/current/api/hyper_api/en-gb/).
- For more information about the `.hyper` format, see [Extract Upgrade to .hyper Format](https://help.tableau.com/v0.0/public/desktop/en-gb/extracting_upgrade.htm).

If you are using Tableau 10.5 and later, you can still use the [Upgrade from the Extract API 2.0 to the Hyper API](https://help.tableau.com/current/api/hyper_api/en-gb/docs/hyper_api_upgrade.html) to create `.hyper` files. However, the Hyper API provides you more options for working with the extract files and offers improved performance.

The Hyper API runs on Windows, Linux and macOS and supports multiple programming languages, including C++, Java and Python and .NET (C#).