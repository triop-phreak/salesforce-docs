---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23b8c7108f16cf43a6fbb7c7b916fac75844c10bf2a5c177855d30c96e9f4155
title: Maintenance Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_maintenance_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_maintenance_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ac0325c4d92083fd2ffb457773d1c1383248442f37adb59730e492f01ff4f9
description: Learn about maintenance types and how to prepare for them.
products:
  - Cross Cloud
release: "264"
---
# Maintenance Types

Learn about maintenance types and how to prepare for them.

Salesforce release maintenance delivers new features and enhancements, while system maintenance ensures that the backend is stable and secure. Identifying the type of maintenance helps you prepare for a smooth recovery.

Release Maintenance Events   
| Release Maintenance | Description | Additional Information |
| --- | --- | --- |
| Major release | Updates your org with the latest version of Salesforce. Occurs approximately three times a year. | [Prepare for Salesforce Releases](https://trailhead.salesforce.com/content/learn/trails/sf_release_prep) |
| Patch release | Deploys changes and fixes weekly and as needed. |   |
| Daily release | Deploys emergency fixes as needed. |   |

System Maintenance Events   
| System Maintenance | Description | Additional Information |
| --- | --- | --- |
| Org migration | Moves your org to a new instance to balance capacity, to improve performance, and to meet data residency requirements. | [Salesforce Org Migrations Overview](https://help.salesforce.com/s/articleView?id=000384180&type=1&language=en_US) |
| Instance refresh | Moves all orgs on an instance to another instance. The original instance is then retired. center. | [Instance Refresh Maintenance](https://help.salesforce.com/s/articleView?id=000387056&type=1&language=en_US) |
| Site switch | Moves your org from its active instance to the ready instance for disaster recovery testing and validation. | [Optimized Site Switching Overview & FAQ](https://help.salesforce.com/s/articleView?id=000389427&type=1&language=en_US) |
| Database | Updates to improve the database's infrastructure performance and security. |   |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-availability-264-0-0-production-enus/c5981788-d796-4edb-9dae-6d40843adeb9/images/icon_tip.png)

Tip After system maintenance, [check your Trust Notifications subscription](https://help.salesforce.com/s/articleView?id=000387296&type=1&language=en_US) to continue receiving relevant notifications.

#### See Also

- [_Knowledge Article_: How is My Org Impacted During Maintenance?](https://help.salesforce.com/s/articleView?language=en_US&id=000387073&type=1)