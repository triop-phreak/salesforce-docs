---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a9c4c38f1384454465d987c18725f207146d01ae56bce7c370c9dc2a708c58
title: Adopt a Recovery-First Mindset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_adopt_a_recovery_first_mindset.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_adopt_a_recovery_first_mindset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0be2c332c541e0f059e162048b2e43fde6723c615d2d14b434de1dc25797434
description: When an incident occurs, recover availability first then fix the root cause.
products:
  - Cross Cloud
release: "264"
---
# Adopt a Recovery-First Mindset

When an incident occurs, recover availability first then fix the root cause.

Minimize the impact of an incident by focusing on recovering availability quickly before fixing the issue. It can be difficult and time-consuming to fix the root cause, which often equates to longer downtime and a negative impact to your business and users. Adopt a recovery-first mindset that encourages your team to focus on bringing your org back to a stable, online state before deploying fixes. Then your team can take time to research and understand the incident cause and develop thoughtful solutions rather than knee-jerk reactions.

Here are ways to incorporate a recovery-first mindset during incidents.

  
| Potential Cause | First Try | Instead of |
| --- | --- | --- |
| System or service outage (Salesforce or other systems). | Using a business continuity plan through which the IT operations team attempts to recover the system or service and minimize business impact. | Determining why the system or service is down and then trying to fix the problem before it's back online. |
| A recent change or release made to the system. | Reverting changes to a previous stable state. | Finding the root cause in the change or release and attempting to fix it immediately. |
| An unexplained issue not caused by a recent release. | Adopting temporary alternative processes for business continuity and providing monitoring and diagnostics information to appropriate subject matter experts (SMEs) who can investigate and attempt quick recovery. | Engaging every SME to troubleshoot the issue under pressure. |

#### See Also

- [_Salesforce Architects_: Incident Response](https://architect.salesforce.com/well-architected/adaptable/resilient#Incident_Response)
- [_Video_: Site Reliability Engineering at Salesforce](https://www.salesforce.com/video/193050/)