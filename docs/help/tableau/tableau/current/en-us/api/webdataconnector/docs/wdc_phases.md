---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3da4e7a56746300d1e0eb14c525afe9499a4fb57440001eead8ba6721902b7e9
title: WDC Lifecycle and Phases
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/docs/wdc_phases.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_phases.html
source_site: help.tableau.com
content_type: documentation
content_hash: 95b308f3b871e73d42ed0f55c31802bdbb4fb04d97bfd66fcd45cea7bf7aaf08
description: Documentation for the Tableau Web Data Connector
---
**Deprecated** - This repository will be removed with the Tableau 26.3 release.

The Web Data Connector 3.0 framework is deprecated and will not receive further updates. Migrate to the [REST API Connector on Tableau Exchange](https://exchange.tableau.com/products/1111)—built by Tableau, supports JSON and CSV over HTTP GET, Basic/Bearer/OAuth authentication, and runs on Tableau 2023.3 and later. Note: this connector is extract-only and requires a JDBC driver installation.

# WDC Lifecycle and Phases

  

🕐 _2 min read_

This topic explains the overall lifecycle of a Tableau Web Data Connector (WDC). We recommend that you understand the content in the [Get Started](https://help.tableau.com/current/api/webdataconnector/en-us/index.html) topic before diving into this topic.

A WDC is always run with an associated phase. Tableau loads the connector inside a web browser at different times and in distinct phases. This topic explains each of these phases.

## Interactive phase: Interact with the user

In the interactive phase, Tableau launches the connector UI. This is the connector’s UI. During the interactive phase, the following actions happen:

1. **Initialize**: The connector is executed `new Connector(onInitialized)`.
2. **Get user input**: After it’s ready, the connector allows connector-specific input.The connector waits for interaction to be completed by the user. This could be waiting for the user to enter data in a form, waiting for the user to authenticate (for non-OAuth connectors—OAuth happens before the interactive phase), and more. This is optional, if a connector has no need for user input, it can call `connector.submit()` immediately.
3. **Pass the data**: The user data is then passed to the connector in `connector.handlerInputs`. Secrets are passed as an object to `connector.secrets`.
4. **Submit**: The connector calls the function `connector.submit()` to finish the interactive phase.

## Data gathering phase: Fetch data from data source

After the interactive phase has been completed, the connector sends the user data to EPS, which triggers the data gathering phase.

In the data gathering phase, the following steps take place:

1. **Authenticate** (optional): If your connector requires authentication, the pipeline runs the authenticator in the handlers.
2. **Retrieve the data**: The fetcher handler retrieves the data from the connector’s data source, according to how and where you have defined it to fetch your data. (data transportation)
    
    The result of the fetch API is passed to the parser handler.
3. **Transform the data**: The parser handler maps the data to Tableau tables.