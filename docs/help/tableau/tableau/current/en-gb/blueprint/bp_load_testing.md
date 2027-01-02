---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4df6afb8d6f9f646ca402f8b3d4f1e61ee611e99f9bd681b1fd5dfe061859db4
title: Load testing
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_load_testing.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_load_testing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab75163277b7f3d49ba8606490c72bd965ab6f5fc877d47dddb8e45a9bac0d87
description: Blueprint guidance on load testing to understand Tableau Server capacity for your workload and usage.
---
[Skip to main content](#main-content)

# Load testing

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

Load testing helps you understand your Tableau Server’s capacity with respect to your unique environment, data, workload and usage profile. Because data, workload and usage will change as new content is authored, new users are onboarded and the use of analytics increases, load testing should be conducted two to four times a year in conjunction with upgrades and server scale-up or scale-out expansions.

Created by Tableau, [TabJolt](https://github.com/tableau/tabjolt) is a point-and-run load- and performance-testing utility specifically designed for Tableau Server. It helps you understand how Tableau Server scales with increasing workloads to inform your capacity needs. TabJolt automates user-specified loads for any duration, while eliminating the need for script development and script maintenance, which is often required with other load-testing solutions. With increasing user loads, Tableau Server scales nearly linearly with load by adding more nodes to the cluster for Windows and Linux.

Load-testing best practices are listed below:

- Load testing should be conducted with TabJolt on an identical test environment with content restored from the production environment. This is not only from a hardware and Tableau Server topology perspective but also in terms of data volume.
- Select representative content from your top-viewed workbooks. Often the cause of scalability and performance issues can be workbooks being not authored with best practices in mind. If a single-user test on your workbooks shows a very slow response time, then you should optimise those workbooks before you begin a load-testing project.
- During testing, increase the workload to 75-85% CPU utilisation and < 2% error rate.
- Start with the default process configuration determined by Tableau Server’s architecture-aware installer and scale up or out as needed when the threshold is met and sustained.
- In most cases, increasing process counts above the defaults does not improve performance, unless enough hardware resources are available.
- It is always good to know the breaking point of the server in terms of how many users/requests and how much data it can handle.

Developing a test plan:

- Choose representative workbooks.
- Model the expected usage.
- Think about peak usage.
- Run for at least ten minutes.
- Include thinking time.
- Stop other work on the server.