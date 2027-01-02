---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13686132156f96ee94079f091be82f4d2740ffe01472ab1ccdd4f9b49361c73f
title: Data science integration
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a856a86c913b44209ed575e6d566cd5d62abc083497505de79030ab4fda8c9da
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Skip to main content](#main-content)

# Data science integration

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Data science teams use a rapidly evolving and heterogeneous set of tools to draw insights from data. When teams can tie these tools directly into interactive visualisations in Tableau, cutting edge analysis can be seen and understood across organisations. As of Tableau 2020.1, the [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/) creates a new frontier for extending Tableau by allowing developers to integrate new programming languages and software with Tableau’s dynamic calculation language, bringing all stakeholders in the data science process together.

Along with the release of the API, Tableau’s existing Python, R and MATLAB external services are known as “analytics extensions.” The Analytics Extensions API is based off of the original [TabPy External Services API](https://github.com/tableau/TabPy), and TabPy can be considered Tableau’s reference API implementation. Users can connect to their own services through the TabPy/External API connection type in Tableau with support for passing credentials via basic authentication and SSL.

One of the core scenarios for analytics extensions is the integration of predictive models into Tableau visualisations. Dynamic integrations allow for real-time predictions on the latest data, flexible scenario testing and predictions on filtered datasets that would be too large to pre-compute. Combining advanced statistical analytics with Tableau gives you the ability to enable users of all skill levels to reap the benefits without deep knowledge of the underlying statistical packages and functions. Additional configuration in Tableau Server is needed to enable external advanced analytics functionality.

For more details about the Analytics Extensions API, join the [Tableau Developer Programme](https://www.tableau.com/en-gb/developer).