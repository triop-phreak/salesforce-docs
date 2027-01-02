---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c3ff43c59eb3ab02dbde98491e25bde17313ecdd534708f2b02ba81e736d544
title: Troubleshooting Infrastructure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ops-troubleshooting/b2c-troubleshooting-infrastructure.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-troubleshooting-infrastructure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b8a9a024443fe3f532584fc233690bbab2bae54ff929ad6bda87f90645735c1
products:
  - B2C Commerce
---
# Troubleshooting Infrastructure

To effectively troubleshoot B2C Commerce, you must understand its infrastructure.
Start by familiarizing yourself with the basic components of the Salesforce B2C Commerce infrastructure for a *Production *instance, which include:

| Component                                                                             | Description                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Firewall Load Balancer                                                                | A device that controls what requests can enter or leave the B2C Commerce infrastructure.                                                                                                                                                    |
| Requests are distributed to one or more web servers.                                  |
| Web Server                                                                            | A computer that is responsible for accepting HTTP requests from clients and serving them HTTP responses.                                                                                                                                    |
| At least two web servers are provisioned for a production instance.                   |
| Web Adapter                                                                           | B2C Commerce proprietary web server plugin.                                                                                                                                                                                                 |
| Deals with page caching, page assembly, and load distribution to application servers. |
| Local Page Cache                                                                      | A local storage area where frequently accessed data can be stored for rapid access. The local cached copy of data can be accessed instead of recomputing it or retrieving it from the application server, reducing the average access time. |
| Application Servers                                                                   |

Software that executes business logic and presentation.
There are at least two application servers provisioned for a production instance. |
|Shared Database Schema |All application servers of a B2C Commerce instance access the same database schema. Different instances use different schemas. |
|Shared File System (Cartridges, Images, Log Files) |Part of the file system that all application servers of a B2C Commerce instance can access. |

## Session Affinity

It is important to understand how HTTP session affinity works within the infrastructure

- For Web Servers / Web Adapter:
  - Web Servers / Web Adapters are stateless in regard to sessions. Thus, they treat each request as an independent transaction that is unrelated to any previous request.
  - The load balancer randomly distributes a session's requests to the Web Servers. One request can go to one Web Server, and the next request to another.
- For Application Servers
  - Application servers _are_ session-aware because they deal with things like session attributes, authentication information, form data, clickstream data, and the Pipeline Dictionary at an Interaction Continue Node.
  - All the requests of a particular session go to the same application server.
