---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b2447319bf9edf71ec2ea0c94ce4c972c950c21d9c3135784b8141452dbd504
title: Tableau Resource Monitoring Tool Communication Ports
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/en-gb/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3353d96202c92a1100612e5d60713fc077b8c05565311a762bde92cb10a658d7
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Resource Monitoring Tool Communication Ports

This article lists the communication ports the Tableau Resource Monitoring Tool uses, the default port configuration and how to change these ports when your network requirements needs them to be different than what is set by default.

## RMT Server

You can change or update the port information using:

- [rmtadmin master-setup](https://help.tableau.com/current/server/en-gb/rmt-admin-cmdline.htm#rmtadmin_master_setup) command
- Web interface: From the machine where RMT Server is installed, go to: `http://localhost/setup/server`

### RMT Server Communications

Ports used: 9001, 443, and 80

- Setup initially defaults to port 9001, but changes the default to 80 after initial configuration.
- The SSL self signed certificate on initial installation is for port 443. RMT Server listens on port 80 by default and will attempt to forward traffic to 443 for SSL. Any user-specified certificate will also be for port 443.
    - The certificates are used during user traffic to the RMT Server and when the Agent is registered using the Web interface.
    - We generally do not recommend changing port 443. If, however, you need to change this due to your environment restrictions, you will need to explicitly list the port number when connecting to RMT Server. If you are registering the Agent using the web interface, you must explicitly specify the port number to connect to the RMT Server.
- Port 80 is used for non SSL traffic and can be changed either during initial setup or post installation.
- The RMT Server will reach out directly to the Tableau Server gateway for REST API calls.
- The RMT Server will reach out directly to the Tableau Server repository to query information if PostgreSQL info is supplied (optional). For information about configuring SSL between RMT server and the Tableau Server repository, see [Pre-Installation Checklist – Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/en-gb/rmt-install-checklist.htm).

### RabbitMQ

RabbitMQ is the component (message queue) used to broker information between Agents and the RMT Server.

Ports used: 5671, 5672

- RabbitMQ is installed and listens to port 5671 (TLS), 5672 (non-TLS).
- TLS communication for RabbitMQ is enabled by default.

### PostgreSQL Database

Ports used: 5555

- PostgreSQL database is installed and listens to port 5555. This cannot be changed.
- PostgreSQL has an `admin` user that is used by the Resource Monitoring Tool. The `readonly` user is used to connect to the Resource Monitoring Tool PostgreSQL database in .tds files downloaded from the Resource Monitoring Tool web interface. For more information about downloading the .tds files, see [Explore Monitoring Data Using Tableau Data Source Files](https://help.tableau.com/current/server/en-gb/rmt-tds-files.htm).
- PostgreSQL requires SCRAM-SHA-256 authentication. For more information, see [Explore Monitoring Data Using Tableau Data Source Files](https://help.tableau.com/current/server/en-gb/rmt-tds-files.htm).

## Agent

Ports used: 9002, 443, 5672

- During installation, the Agent installer open a web browser that is only used for registration that listens on port 9002.
- If Agent registration is done using the web interface, the registration process uses port 443. If the registration is done using the command line, the registration process goes through RabbitMQ and uses port 5672.
- Agent sends log files and WMI information through RabbitMQ over port 5672.