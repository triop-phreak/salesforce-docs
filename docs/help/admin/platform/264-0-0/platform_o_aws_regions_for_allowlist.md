---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dae009d62bb373352f007bd8e849107ed49fc0de5b8e6f95a9d8ee99fbea3eb
title: Own Regions and IP Addresses for Allowlisting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_aws_regions_for_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_aws_regions_for_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffa7058fb24d0a2490f89bc1141b892a3fb81793b29675416d7d3240d8de2cce
description: When you limit network traffic to Salesforce, add these IP addresses to the list of Login IP Ranges. This will let Own connect to your environment.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Own Regions and IP Addresses for Allowlisting

When you limit network traffic to Salesforce, add these IP addresses to the list of Login IP Ranges. This will let Own connect to your environment.

You can choose an Own Region for the storage of data depending on the Own products being used. Keep in mind the following points:

- The region is compliant with regulations for your location. Non-US-based organizations containing data on US customers may want to use a US-based region.
- The region covers or is close to your geographic location.
- The region supports the Own products you use.

Own does not have a concrete recommendation for selecting a server as each organization operates differently. However, if you have no specific requirements, it is best to select a server near the region of your Salesforce instance.

Allowlist these URLs:

- app.owndata.com
- auth.owndata.com
- The regional URLs of any region you have an account in. For example, if you have a region in usgov2, allow the following URL: usgov2.owndata.com. You can see the region name in the left-side navigation bar in the Own Platform.

These settings apply to org-wide settings and profile settings in some cases, depending on your configuration. The tables include the country locations where the data of each region is stored.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note All US regions carry HIPAA compliance.

The following addresses are for products accessed through the Own platform. For IP addresses for Own Archive, see [Archive Regions and IP Addresses for Allowlisting](https://help.salesforce.com/s/articleView?id=platform.archive_o_regions_and_ip_addresses_for_allowlisting.htm&release=264.0.0&type=5 "Find the AWS and Azure data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.")

## Own Regions and AWS IP Addresses for Allowlisting

Allowlist these AWS IP addresses for the Own Data Platform regions in North America, Europe & The United Kingdom, Singapore and Australia.

## North America

    
| Own Region Name | AWS Region Name | Status | Location | IP Addresses |
| --- | --- | --- | --- | --- |
| useast2 | us-east-1 |   | North VA, US | 18.232.254.174, 3.211.10.156, 44.196.234.121, 54.235.205.149 |
| app1 | us-east-1 | Closed to new customers and existing customers adding a new region. | North VA, US | 52.71.225.201, 52.71.168.217, 100.24.184.20, 18.232.218.49, 18.232.242.31 |
| hipaa1 | us-east-1 | Closed to new customers and existing customers adding a new region. | North VA, US | 52.4.24.63, 52.0.123.243, 3.215.9.143, 3.218.57.161 |
| usgov2 | us-gov-west-1 |   | OR, US | 52.61.196.250, 52.61.16.244, 3.31.106.92, 3.31.157.57 |
| us2.ogc-ownbackup FedRamp Authorized | us-gov-west-1 |   | North West, US | 3.32.93.141, 15.200.72.90, 3.31.180.4, 15.200.61.33 |
| ca1 | ca-central-1 |   | Central Region, Canada | 35.182.9.40, 35.182.46.254, 15.156.138.127, 52.60.100.75 |

## Europe & The United Kingdom

    
| Own Region Name | AWS Region Name | Status | Location | IP Addresses |
| --- | --- | --- | --- | --- |
| emea2 | eu-central-1 |   | Frankfurt, Germany | 3.68.14.130, 3.66.243.218, 3.122.167.207, 18.153.239.248 |
| emea1 | eu-central-1 | Closed to new customers and existing customers adding a new region. | Frankfurt, Germany | 52.28.163.240, 52.28.160.154, 18.153.197.21, 3.125.152.181 |
| uk1 | eu-west-2 |   | London, UK | 35.177.225.11, 3.9.87.201, 18.171.70.204, 35.177.122.67 |

## Singapore

    
| Own Region Name | AWS Region Name | Status | Location | IP Addresses |
| --- | --- | --- | --- | --- |
| sg1 | ap-southeast-1 |   | Asia Pacific (Singapore) | 52.220.250.250, 52.220.53.240, 13.251.238.62, 54.251.111.234 |

## Australia

    
| Own Region Name | AWS Region Name | Status | Location | IP Addresses |
| --- | --- | --- | --- | --- |
| au1 | ap-southeast-2 |   | Sydney, Australia | 13.236.99.148, 13.211.16.11, 3.104.209.136, 3.104.212.142 |

## Own Regions and Azure IP Addresses for Allowlisting

Allowlist these Azure IP addresses for the Own Data Platform and Archive Console regions in North America, Europe & The United Kingdom, and Australia.

**North America**

   
| Own Region Name | Azure Region Name | Location | IP Addresses |
| --- | --- | --- | --- |
| hipaa4 | west-us-2 | WA, US | 52.229.24.79, 20.69.130.58, 20.252.12.68, 51.143.114.23, 51.143.114.29, 51.143.114.25 |
| ca4 | ca-central | Central Region, Canada | 20.116.144.37, 20.104.207.245, 52.228.101.19, 4.204.2.204, 4.204.1.215, 4.204.2.163 |

**Europe and The United Kingdom**

   
| Own Region Name | Azure Region Name | Location | IP Addresses |
| --- | --- | --- | --- |
| emea4 | west-europe | Amsterdam, Netherlands | 13.81.98.210, 52.157.225.121, 20.31.116.122, 135.236.59.198, 135.236.59.236, 135.236.60.112 |

**Australia**

   
| Own Region Name | Azure Region Name | Location | IP Addresses |
| --- | --- | --- | --- |
| au4 | australia-east | NSW, Australia | 20.53.114.76, 20.213.63.32, 20.53.108.254, 4.237.226.116, 4.237.226.108, 4.237.226.112 |