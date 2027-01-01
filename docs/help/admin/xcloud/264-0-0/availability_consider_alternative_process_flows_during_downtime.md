---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c11606687c4e29c61c9433df36222057205a6257f382ebd55ab1c840c915cda9
title: Consider Alternative Process Flows during Downtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_consider_alternative_process_flows_during_downtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_consider_alternative_process_flows_during_downtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f604a4b0c113a277edac0f086a799771100bc6eeba1637595da63b7aa4032b
description: Design alternative processes, especially for business-critical processes, in the unlikely event of downtime.
products:
  - Cross Cloud
release: "264"
---
# Consider Alternative Process Flows during Downtime

Design alternative processes, especially for business-critical processes, in the unlikely event of downtime.

For business-critical processes, think about how your users engage with your org and the potential impact if Salesforce was unavailable to them. Consider where you can make adaptations to your own processes and your org to workaround downtime.

## Create Meaningful Error Messages

Default error messages tend to be generic and describe what happened in technical terms. When an error occurs that affects a user’s workflow for business-critical operations, consider creating error messages that provide meaningful, contextual information so that the user can act beyond escalating to your internal IT team.

- Use contextual error messages that tell users how to fix user entry errors. For example, if a record can’t be saved due to missing information, provide instructions directly in the error message on what information is still required before they’re able to continue.
- If a feature is unavailable, provide workarounds, links to relevant business continuity planning instructions, or an alternative process in an error message so users can continue their task.
- To eliminate the need for a user to manually notify your IT support team, consider creating a process that alerts your team when a user encounters an error.

## Develop Automated Alternative Processes

Instead of designing a singular process path that rejects user interaction at the first point of failure, consider building an alternative process into the system in those potential failure points. Especially for potential failure points that depend on other systems or services that occasionally fail, an alternative strategy can help users work around specific system issues and minimize business impact.

A common example is the use of an external address validation system in Salesforce. If the validation system is temporarily unavailable, provide an alternative process where the user can enter the address manually, and flag the address as unvalidated so that it can be revalidated when the system comes back online.

- Give users the ability to save their work in a temporary status and then auto-process the data when the issue is resolved.
- For business-critical processes using third-party validation services, consider engaging a secondary validation service in the event that the validation service is unavailable or create a manual entry process.

## Bulk-Proof the Incident Recovery Process

Create a bulk-proof recovery process, especially for high-volume environments, that efficiently processes the backlog of transactions that accumulated during downtime and incoming transactions following your org's recovery. A bulk-proof recovery process helps to reduce the risk of transaction delays that impact the user experience even after your org is online.

If possible, design solutions to process records in bulk, not just one record at a time, so the system can effectively handle records in large volumes in batches.

#### See Also

- [Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management.htm&type=5&language=en_US)
- [Batch Management Developer Resources](https://help.salesforce.com/s/articleView?id=ind.reference_batch_management_developer_resources.htm&type=5&language=en_US)
- [_Blog_: Error Handling Best Practices for Lightning and Apex](https://developer.salesforce.com/blogs/2017/09/error-handling-best-practices-lightning-apex)
- [_Trailhead_: Automate Your Business Processes with Salesforce Flow](https://trailhead.salesforce.com/content/learn/trails/automate_business_processes)