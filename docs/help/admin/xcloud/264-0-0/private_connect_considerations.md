---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48d95b43e6115f1130ca6c0d6f80c65cd9dc3b715b8b98685ae70928e6aadfe0
title: Considerations for Private Connect with AWS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/private_connect_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.private_connect_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2690c0ffdce68e3618394ba66b4d8b1cef9f5c889ed72e209add48e67c59475
description: Before provisioning an inbound or outbound connection with an AWS VPC (Virtual Private Cloud), check these considerations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Private Connect with AWS

Before provisioning an inbound or outbound connection with an AWS VPC (Virtual Private Cloud), check these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required User Permissions

Users who aren’t admins can modify inbound and outbound Private Connections using the Tooling, Metadata, and Connect APIs. They can also use third-party tools that are built on these APIs, such as Amazon AppFlow. But before users can use these APIs or tools to modify Private Connections, they must be assigned these user permissions.

- Allow user to modify Private Connections
- Modify Metadata Through Metadata API Functions

Enable these user permissions by creating or modifying a [permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US) and assigning it to the user. In Setup, these permissions are listed in the System Permissions section of the Permission Sets page. Creating a separate permission set with these permissions is useful for users who use third-party tools to modify Private Connections but don’t need other administrative permissions.

## Current Availability

For a list of the supported AWS regions, see this [knowledge article](https://help.salesforce.com/s/articleView?id=000396845&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The AWS Regions dropdown in the Private Connect Setup page shows only the regions that your Salesforce org can access. If you don’t see your targeted VPC region in the dropdown, contact AWS support to discuss the best network architecture options.

Private Connect inbound supports only port 443 (HTTPS). Private Connect inbound doesn’t support port 8443, because that port is used by mTLS.

Private Connect is a platform-level network capability. Any Salesforce cloud or managed package that routes callouts through named credentials is supported, including but not limited to:

- Communications Cloud
- Experience Cloud
- Financial Services Cloud
- Health Cloud
- Platform Cloud
- Sales Cloud
- Service Cloud

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Private Connect also supports AppExchange Partners on each of the listed clouds.

Supported Salesforce Features

- Inbound: All supported public APIs
- Outbound:
    - Agent Actions backed by External Services
    - Apex Callouts
    - Change Data Capture
    - External Services
    - OData 4.01 Adapter for Salesforce Connect
    - Platform Events
    - Salesforce Connect Custom Adapter
    - Salesforce Connect SQL Adapter for Amazon Athena
    - Salesforce Connect SQL Adapter for Snowflake
- CRM Analytics

Unsupported Salesforce Features

- [Locked sessions to the IP address from which they originated](https://help.salesforce.com/articleView?id=admin_loginrestrict.htm&type=5&language=en_US)
- [Asynchronous callouts with Apex continuations](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_continuation_overview.htm)

## Licensing

Each Private Connect license allows for one provisioned connection in each direction, inbound and outbound. Each connection represents a one-to-one mapping between an org ID and a VPC Endpoint ID. Every provisioned connection requires a Private Connect license. For example, four inbound connections require four licenses, leaving four available outbound connections.

There’s a per-org limit of 1,000 connections per direction. Connections in an unprovisioned state don’t count toward your license.

## Rate Limits

The data rate limit is managed on an hourly basis. Data doesn’t roll over after an hour or accumulate. Rate limits are managed separately for inbound connections and outbound connections.

- Inbound connections are used by tools like MuleSoft or Amazon AppFlow to call in to the standard enterprise APIs.
- Outbound connections are used by Apex code or platform tools like Flow and External Services to fetch data from external systems.

The initial license purchase entitles the org to 225 MB of data per hour. Usage is expressed in hourly terms because the `PrivateConnectOutboundCalloutHourlyLimitMB` limit returned by the [Limits API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm) allows you to track the remaining outbound allocation on a per-hour basis.

If you reach the outbound connection limit, outbound traffic stops until the counter resets at the beginning of the next hour. The inbound connection limit is contractual, not technical. You must monitor and enforce the inbound connection limit for your Salesforce org. Standard enterprise API limits also apply to inbound connections.

Contact Salesforce to purchase a separate add-on license for more data. Outbound connections can’t transfer more than 56.48 GB of data per hour.

  
| Direction | Default Rate Limit Per Org Per Hour | Max Rate Limit Per Org Per Hour |
| --- | --- | --- |
| Inbound | 225 MB | 56.48 GB |
| Outbound | 225 MB | 56.48 GB |

## Sandbox, Scratch Org, and Developer Org Limitations

 
| Environment | Limitations |
| --- | --- |
| Full and Partial Copy Sandboxes | Private connections aren’t copied from production orgs and must be recreated in sandbox environments. You can create and provision connections. |
| Developer and Developer Pro Sandboxes | Private connections aren’t copied from production orgs and must be recreated in sandbox environments. You can create connections, but you can’t provision them. |
| Scratch Orgs | You can create connections, but you can’t provision them. |
| Developer Orgs | Private connections aren’t copied from production orgs and must be recreated in sandbox environments. You can create connections, but you can’t provision them. You must request a new full or partial copy sandbox by contacting your account executive. |

## Standards Compliance

Private Connect maintains compliance with these standards:

- ISO 27001, 27017, 27018
- SOC 2 Type II
- ASIP Santé HDS
- NEN 7510
- PCI-DSS

If you want to build health care applications on Salesforce that comply with the US Health Insurance Portability and Accountability Act (HIPAA), contact your account executive about signing a Business Associate Addendum.

See [Compliance engineered for the Cloud](https://compliance.salesforce.com/en) for more information about these standards.

#### See Also

- [_Knowledge Article_: Private Connect in Salesforce Government Cloud Plus](https://help.salesforce.com/s/articleView?id=000395778&type=1&mode=1&language=en_US)
- [_Knowledge Article_: Troubleshoot and fix Salesforce Private Connect inbound connection issues](https://help.salesforce.com/articleView?id=000356346&language=en_US&type=1&mode=1)