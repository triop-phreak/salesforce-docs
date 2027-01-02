---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20f6584dcffb529d51cbaddc214bd330c0ae16595313d097314233715dacd124
title: Data Connect for Private Network Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/en-us/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ced217584767305e3379a0f6d89568361c73c1a9fd2bfad2a5bf9e9edc018410
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Data Connect for Private Network Data

As of September 2025, Tableau Data Connect is no longer available for new deployments. We recommend that existing customers migrate their Data Connect deployment to [Private Connect](https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm) or [Tableau Bridge](https://help.tableau.com/current/online/en-us/data_fresh_sync_section.htm). Data Connect will be retired in the future.

Data Connect is a paid subscription service available to Tableau Cloud Enterprise and Tableau+ customers. After you have purchased Data Connect, the site admin will be able to configure the service in the settings page of Tableau Cloud.

Tableau Bridge provides a way to access private network data that is behind a corporate firewall, or locked down inside a virtual private cloud. After a connection is established to Tableau Cloud, Bridge queries your local data as requests arrive and sends the private results back to Tableau Cloud.

Similar to Tableau Bridge, Data Connect provides access to private network data, but provides a remotely managed, monitored, and streamlined solution for connecting to your on-premise data.

![Various components of the Data Connect environment and the responsibility for managing those components.](/tableau/current/en-us/online/en-us/Img/data_connect-security_656x447.png)

Data Connect operates as a shared responsibility model. With this model, you supply the compute resources, which consist of a Data Connect Kubernetes cluster that is hosted in your environment and Tableau is responsible for managing the cluster. Tableau reduces the overhead of administration by remotely managing, monitoring, and maintaining the Kubernetes cluster. With the ability to perform remedial actions to enable continuous availability, Tableau eliminates the need to monitor traffic and connection status. In addition, to reduce latency and lower network congestion, Data Connect allows you to determine the data center, and edge locations and environments that best meet your requirements for performance.

## Other articles in this section