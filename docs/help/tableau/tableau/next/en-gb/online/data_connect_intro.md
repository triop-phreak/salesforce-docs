---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9de74591cd104d71e9036e7831c0cdf936b551ac8d847b220ec3394f47c61ab
title: Data Connect for Private Network Data
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/data_connect_intro.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b6df5e42a13b5ddbf4594fbd8c3bcc451d1c5dc51abee422ada7a31525e5986
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Data Connect for Private Network Data

As of September 2025, Tableau Data Connect is no longer available for new deployments. We recommend that existing customers migrate their Data Connect deployment to [Private Connect](https://help.tableau.com/current/online/en-gb/private_connect_migrate_from_bridge.htm) or [Tableau Bridge](https://help.tableau.com/current/online/en-gb/data_fresh_sync_section.htm). Data Connect will be retired in the future.

Data Connect is a paid subscription service available to Tableau Cloud Enterprise and Tableau+ customers. After you have purchased Data Connect, the site admin will be able to configure the service in the settings page of Tableau Cloud.

Tableau Bridge provides a way to access private network data that is behind a corporate firewall or locked down inside a virtual private cloud. After a connection has been established to Tableau Cloud, Bridge queries your local data as requests arrive and sends the private results back to Tableau Cloud.

Similar to Tableau Bridge, Data Connect provides access to private network data but provides a remotely managed, monitored and streamlined solution for connecting to your on-premise data.

![Various components of the Data Connect environment and the responsibility for managing those components.](/tableau/next/en-gb/online/en-gb/Img/data_connect-security_656x447.png)

Data Connect operates as a shared responsibility model. With this model, you supply the compute resources, which consist of a Data Connect Kubernetes cluster that is hosted in your environment and Tableau is responsible for managing the cluster. Tableau reduces the overhead of administration by remotely managing, monitoring and maintaining the Kubernetes cluster. With the ability to perform remedial actions to enable continuous availability, Tableau eliminates the need to monitor traffic and connection status. In addition, to reduce latency and lower network congestion, Data Connect allows you to determine the data centre, and edge locations and environments that best meet your requirements for performance.

## Other articles in this section