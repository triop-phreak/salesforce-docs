---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68da6b2de5004c892c67dabef311dfa6314841398af50b42ff14a7b6283a6ecf
title: Hardware platform
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_hardware_platform.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ba9a77543718603e41391736f1cddaf17a7979b2051b6d1c21cf1e67ade8de8
description: Blueprint hardware platform guidance covering requirements, sizing, scalability, HA, and disaster recovery.
---
[Skip to main content](#main-content)

# Hardware platform

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

Tableau Server can be installed on-premises with physical or virtual machines or in the cloud and supports Windows or Linux operating systems. To determine your hardware platform and sizing, consider these variables: your environment, sources of data and management to provide self-service data access, potential workload from all users and actual usage data. If this is the first time you are deploying Tableau Server, you should focus on your environment standards and sources of data. For existing deployments, you will analyse Tableau Server data to evaluate workload and usage in addition to environment and sources of data.

## Hardware requirements

Regardless of where you choose to deploy Tableau Server, properly-sized hardware is critical. Your planning should align with evolving business needs by assessing server utilisation and user engagement more frequently, scaling more frequently and changing topology more frequently than other software applications. Review the corresponding link to the hardware platform that fits your enterprise standards:

- Recommended baseline configurations ([Windows](https://help.tableau.com/current/server/en-gb/server_baseline_config.htm#Hardware) | [Linux](https://help.tableau.com/current/server-linux/en-gb/server_baseline_config.htm#Hardware))
- [Tableau Server on VMware VSphere](https://www.tableau.com/en-gb/learn/whitepapers/tableau-server-vmware-vsphere)
- AWS instance type and size ([Windows](https://help.tableau.com/current/server/en-gb/ts_aws_virtual_machine_selection.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/ts_aws_virtual_machine_selection.htm))

- Google Compute Engine Virtual Machine Type and Size ([Windows](https://help.tableau.com/current/server/en-gb/ts_gcp_virtual_machine_selection.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/ts_gcp_virtual_machine_selection.htm))

- Microsoft Azure Virtual Machine Type and Size ([Windows](https://help.tableau.com/current/server/en-gb/ts_azure_virtual_machine_selection.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/ts_azure_virtual_machine_selection.htm))
- Alibaba Cloud ECS instance type and size ([Windows](https://help.tableau.com/current/server/en-gb/ts_alibaba_virtual_machine_selection.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/ts_alibaba_virtual_machine_selection.htm))

If you deploy Tableau Server in the cloud, using dedicated hardware and static allocation of RAM eliminates varied performance due to resource contention. If cost is a consideration, virtual hardware is also viable. We recommend testing your own infrastructure to find the configuration that best fits your needs. For an example of how to conduct such a test, please see the [Tableau at the speed of EC2 white paper](https://www.tableau.com/en-gb/learn/whitepapers/tableau-speed-of-aws-ec2). (This experiment was conducted in AWS, but the testing theory extends to any cloud provider.)

## Initial sizing

Your Tableau account team is available to assess your requirements and assist with sizing. In an initial deployment of Tableau, you should estimate 600-800 Explorers per 8-core node, assuming 10% active users (interactive, concurrent requests made to Tableau Server, including consuming dashboards on a laptop or mobile device, web authoring, and connecting to and querying published data sources). This is only a starting point and should not be considered a hard sizing rule beyond the initial deployment. Memory should be at least 8 GB of RAM per core for a production server. For less than 40-core clusters, use 8-core nodes, and in clusters greater than 40-cores, use 16-core nodes. The relative workload of each licence type must be factored into hardware sizing. Assuming an Explorer counts as 1 user, a Creator has a relative workload of 2.4 users, while a Viewer has a relative workload of 0.75 of a user. Using these workload coefficients, you can estimate the cluster’s capacity. The following table shows examples of equivalent workloads on each row:  

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Creators</p></th><th><p>Explorers</p></th><th><p>Viewers</p></th></tr></thead><tbody><tr><td><p>Workload 1</p></td><td><p>25</p></td><td><p>300</p></td><td><p>586</p></td></tr><tr><td><p>Workload 2</p></td><td><p>50</p></td><td><p>333</p></td><td><p>462</p></td></tr><tr><td><p>Workload 3</p></td><td><p>75</p></td><td><p>234</p></td><td><p>514</p></td></tr><tr><td><p>Workload 4</p></td><td><p>100</p></td><td><p>171</p></td><td><p>518</p></td></tr></tbody></table>

The actual workload of Creators, Explorers and Viewers may vary with usage of Tableau Server features, such as frequency of connecting to data and web authoring, as well as viewing and interacting with content. As users are onboarded and start creating and consuming content, you should monitor the hardware and content utilisation to make informed decisions on server sizing using data from hardware monitoring tools and Tableau Server’s Repository. For more information, see [Tableau Monitoring](https://help.tableau.com/current/blueprint/en-gb/bp_monitoring.htm) and [Measurement of Tableau user engagement and adoption](https://help.tableau.com/current/blueprint/en-gb/bp_measure_user_engagement.htm)

## Scalability

In both new and existing deployment scenarios, the goal is to proactively maintain sufficient availability, capacity and headroom and minimise resource contention. Like other enterprise platforms, Tableau Server scales up by adding processor, memory and/or disk capacity, or scales out by adding more nodes to a cluster. Tableau Server scales nearly linearly with the addition of hardware resources, according to your unique environment, data, workload and usage mix. Load testing and capacity planning should be conducted regularly, as outlined in [Tableau maintenance](https://help.tableau.com/current/blueprint/en-gb/bp_maintenance.htm).

Scalability and performance are heavily dependent on external systems, such as sources of data, volume of data, network speeds, user workloads and workbook design, which can change rapidly as deployments progress. For example, assuming a correctly-sized hardware configuration for the initial deployment, unplanned user onboarding, unmonitored utilisation, inefficient workbooks, suboptimal data extract design and peak-hour refresh schedules can have a major impact on server performance and user experience, causing performance to degrade from the cumulative effect of the separate incidents. For more information, see the [Tableau Server scalability white paper](https://www.tableau.com/en-gb/learn/whitepapers/tableau-server-scalability-10-5).

When deploying Tableau Server in the cloud, you can leverage all existing scaling abilities of the Tableau platform including [hot topology](https://help.tableau.com/current/server/en-gb/server_process_hot_topo.htm). With a simple restart of the server, you can also change the underlying machines supporting the platform as long as their public IP address does not change.

For single-node deployments, you may also turn off Tableau Server machines during downtimes to reduce machine costs. Doing so with a multi-node cluster will put Tableau in a degraded state. But you can utilise [hot topology](https://help.tableau.com/current/server/en-gb/server_process_hot_topo.htm) to responsively adjust Tableau Server process allocation, allowing you to tune the balance of machine costs and capacity needs. Auto-scaling functionality that terminates or instantiates machines based on demand is not supported.

## Server environments

In addition to your production environment, Tableau recommends one test environment for testing upgrades and server topology changes. Your production environment will support modern analytics using production and sandbox projects with content validation, promotion and certification processes – all in one environment. For more information on these content management processes, see [Tableau governance](https://help.tableau.com/current/blueprint/en-gb/bp_governance.htm). The production and test environments should have identical hardware specs, server topology and configuration. This will allow administrators to test upgrades and participate in beta programmes in the test environment by restoring back production content.

Some organisations have IT policies that require three environments – Development, QA, and Production – to isolate use cases for content development, testing and consumption into separate Tableau Server installations. If this is a requirement for your organisation, each of the three environments must be licensed separately, as they would be considered three production environments as defined in Tableau's End User Licence Agreement. The production and test environments should have identical hardware specs, server topology and configuration. If you are required to run three separate environments, try not to replicate a traditional waterfall development cycle with a modern analytics platform. Users may favor the QA environment to circumvent stringent policies or delays to get content into production, so work towards a good balance by automating content migration to the production server with the [Content Migration Tool](https://help.tableau.com/current/server/en-gb/cmt-intro.htm) found in [Tableau Advanced Management](https://help.tableau.com/current/server/en-gb/itm_intro.htm) or custom workflow scripts using Tableau’s REST APIs. The development environment does not have to have identical hardware specs to the production and QA environments, unless the development environment is used for upgrade testing or participation in beta programmes.

## High Availability

You should install and configure Tableau based on your availability requirements and add additional nodes for capacity and/or for high availability ([Windows](https://help.tableau.com/current/server/en-gb/distrib_ha.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/distrib_ha.htm)). To support mission-critical use cases, you should deploy a high-availability (HA) cluster configuration with an external load balancer ([Windows](https://help.tableau.com/current/server/en-gb/distrib_lb.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/distrib_lb.htm)).

An HA installation of Tableau Server has a minimum of three nodes and multiple redundant instances of key processes (the Repository, file store/Data Engine and coordination service) on different nodes. The goal is to minimise system downtime by eliminating single points of failure and enabling detection of failures with failover where possible. For more information, see the [Tableau Server high availability white paper](https://www.tableau.com/en-gb/learn/whitepapers/tableau-server-high-availability-delivering-mission-critical-analytics-scale).

Follow the pattern below to build your HA cluster:

1. Install the initial node and allow the architecture-aware smart installer to configure processes ([Windows](https://help.tableau.com/current/server/en-gb/config_general.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/config_general.htm)). The active Repository is on Node 1.
2. Replicate the process configuration on other VizQL nodes, ensuring redundancy ([Windows](https://help.tableau.com/current/server/en-gb/install_additional_nodes.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/install_additional_nodes.htm)). The passive Repository is on Node 2. Node 3 processes will mirror Nodes 1 and 2, except there will be no Repository process on it.
3. Add Coordination Service Ensemble and Client File Service ([Windows](https://help.tableau.com/current/server/en-gb/distrib_ha_zk.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/distrib_ha_zk.htm)).
4. Add the external load balancer ([Windows](https://help.tableau.com/current/server/en-gb/distrib_lb.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/distrib_lb.htm)).

![A diagram of a Tableau Server high-availability deployment with three nodes.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_hardware_platform.png)

A 3-Node Tableau Server HA Deployment (Note: Coordination Service and Client File Service are not explicitly shown)  

The need for specialised nodes evolves over time. Extract-heavy and frequent extract refresh workloads should be isolated from the interactive visualisation-rendering workload. In an extract-heavy environment, most data sources are extracts. Having a few extremely large extracts could put your deployment in this category, as would having many small extracts. Deployments where extracts are frequently refreshed, such as several times a day during business hours, should be isolated on specialized backgrounder nodes. To isolate the workload of the backgrounder process, add specialized backgrounder nodes, ensuring redundancy, as shown in Nodes 4 and 5 below. Using node roles, you can configure where certain types of workloads are processed on your Tableau Server installation. The node roles features allows you to dedicate and scale resources to specific workloads. For more information on configuring node roles for backgrounder and file store, see [Workload management through node roles](https://help.tableau.com/current/server/en-gb/server_node_roles.htm).

![A diagram of a Tableau Server high availability deployment with five nodes.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_hardware_platform_1.png)

A 5-Node Tableau Server HA Deployment (Note: Coordination Service and Client File Service are not explicitly shown)

Starting in 2019.3, you can deploy Tableau Server Repository to Amazon Relational Database Service (RDS). The Tableau Server Repository is a PostgreSQL database that stores data about all user interactions, extract refreshes and more. Amazon RDS offers scalability, reliability, high availability and security built in for PostgreSQL. By integrating with AWS to configure Tableau Server external repository, you will be able to take advantage of these additional benefits of deploying the cloud. For more information, see [Tableau Server External Repository](https://help.tableau.com/current/server/en-gb/server_external_repo.htm).

When deploying Tableau Server in the public cloud, you have a few options to further mitigate risk of downtime. For example, deploying each node of Tableau Server in its own virtual network or in different availability zones/zones are both supported. However, separating your environment could come at the expense of increased latency across the system. Before finalising your environment, consider testing both performance and availability to ensure you have the appropriate balance for your data community. Tableau Server does not support deploying a multi-node cluster across different regions.

## Disaster Recovery

When planning for disaster recovery (DR) in your Tableau environment, there are two main factors to consider: Recovery Time Objective (RTO) and Recovery Point Objective (RPO). The RTO is a measure of how much downtime your business can accept before a full recovery, and it influences how often you restore your backups to an alternative cluster and the amount of infrastructure investment. The RPO, a measure of how much data loss your business can tolerate, influences how often you will need to take backups of your system. For Tableau Server the RPO cannot be shorter than the time it takes to complete a full backup of your server. The table below illustrates how to plan for a range of RTO requirements:

<table class="table--plain"><thead><tr><th><p>High RTO</p></th><th><p>Medium RTO</p></th><th><p>Low RTO</p></th></tr></thead><tbody><tr><td><p>New hardware/VMs obtained in case of an outage</p></td><td><p>Machines are provisioned but not running</p></td><td><p>Dedicated hardware that is always running with identical configuration and topology to production</p></td></tr><tr><td><p>Install Tableau Server</p></td><td><p>Tableau Server installed</p></td><td><p>Backups are restored regularly to the DR environment</p></td></tr><tr><td><p>Restore backup to the new environment</p></td><td><p>Restore latest backup to the cold standby environment</p></td><td><p>External load balancer/DNS routing that can be updated to point to the DR environment</p></td></tr><tr><td><p>Several hours or days</p></td><td><p>A few hours</p></td><td><p>Within minutes</p><p>&nbsp;</p></td></tr></tbody></table>

Whether you host Tableau Server on-premises or in the cloud, the backup process is the same. Use the [TSM Backup](https://help.tableau.com/current/server/en-gb/db.htm) command to generate a backup of the Tableau Server and restore that backup on a new machine. Taking a snapshot of a Tableau Server machine and restoring on a new machine is not supported. For more information, see [Mission-critical reliability](https://www.tableau.com/en-gb/enterprise-it/stability) for high-availablity and disaster-recovery concepts and white papers.