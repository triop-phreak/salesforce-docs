---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76a6d7f8a17a8610fa7a8643d6c87995f07a4a494557a87392d0cbc6fe47bf41
title: Data Science Integration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10b3d0d94cd0e63d1a5ba58dd1be229cb7bf5e3b5986319334ea4f00fcf71eb9
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Skip to main content](#main-content)

# Data Science Integration

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Data science teams use a rapidly evolving and heterogeneous set of tools to draw insights from data. When teams can tie these tools directly into interactive visualizations in Tableau, cutting edge analysis can be seen and understood across organizations. As of Tableau 2020.1, the [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/) creates a new frontier for extending Tableau by allowing developers to integrate new programming languages and software with Tableau's dynamic calculation language, bringing all stakeholders in the data science process together.

Along with the release of the API, Tableau's existing Python, R, and MATLAB External Services are known as "Analytics Extensions." The Analytics Extensions API is based off of the original [TabPy External Services API](https://github.com/tableau/TabPy), and TabPy can be considered Tableau's reference API implementation. Users can connect to their own services through the TabPy/External API connection type in Tableau with support for passing credentials via basic authentication and SSL.

One of the core scenarios for Analytics Extensions is the integration of predictive models into Tableau visualizations. Dynamic integrations allow for real-time predictions on the latest data, flexible scenario testing, and predictions on filtered datasets that would be too large to pre-compute. Combining advanced statistical analytics with Tableau gives you the ability to enable users of all skill levels to reap the benefits without deep knowledge of the underlying statistical packages and functions. Additional configuration in Tableau Server is needed to enable external advanced analytics functionality.

For more details about the Analytics Extensions API, join the [Tableau Developer Program](https://www.tableau.com/developer).