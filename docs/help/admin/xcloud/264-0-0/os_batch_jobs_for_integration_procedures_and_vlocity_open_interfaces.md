---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbbdf416efd140477a2dd5eac06f79160446d01fb6d826bcc335cbc8f6d4a14c
title: Batch Jobs for Integration Procedures and Vlocity Open Interfaces (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_batch_jobs_for_integration_procedures_and_vlocity_open_interfaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_batch_jobs_for_integration_procedures_and_vlocity_open_interfaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 712dd31fc91f310d0a63f20d14d2dc94766cd5937d6705f4197373773a75737c
description: For the managed package runtime, the Vlocity batch framework lets you run an Integration Procedure or VlocityOpenInterface on a schedule. Typical use cases are a recurrent billing cycle or a scan for insurance policies that come up for renewal in the next 60 days. When a job is run, it sends its input to an Integration Procedure or Apex method that processes the records.
products:
  - Omnistudio
release: "264"
---
# Batch Jobs for Integration Procedures and Vlocity Open Interfaces (Managed Package)

For the managed package runtime, the Vlocity batch framework lets you run an Integration Procedure or VlocityOpenInterface on a schedule. Typical use cases are a recurrent billing cycle or a scan for insurance policies that come up for renewal in the next 60 days. When a job is run, it sends its input to an Integration Procedure or Apex method that processes the records.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The input can be one of the following:

- Null: The Integration Procedure or VlocityOpenInterface finds data using its Actions or methods.
- SOQL query: The result of a static query is the input.
- JSON data with merge fields: The Integration Procedure is called by a business process that has contextual data, such as an Omniscript, and is queued immediately rather being scheduled.

To define the jobs to be run, you add records to the Vlocity Scheduled Job custom object. To launch scheduled jobs, you can:

- Run the Vlocity batch framework
- Launch jobs programmatically
- Use a [Batch Action](https://help.salesforce.com/s/articleView?id=xcloud.os_batch_action_for_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, the Batch Action runs a Vlocity Scheduled Job with a Data Source Type of Data Input, Query, List Input, or No Input. A Vlocity scheduled job calls either another Integration Procedure or a VlocityOpenInterface.") in an Integration Procedure

The following sections describe these tasks in detail.

- **[Batch Framework Initialization (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_batch_framework_initialization.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Vlocity batch framework launches the jobs that are defined in the Vlocity Scheduled Job custom object. To start the Vlocity batch framework, you must execute Apex code, which creates an instance of the framework and invokes its start method.
- **[Programmatic Job Invocation (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_programmatic_job_invocation.htm&release=264.0.0&type=5)**  
    For the managed package runtime, use VlocityBatchFramework methods to start scheduled jobs with a Data Source Type of Query. You can start all jobs, multiple jobs, or a single job. You can also invoke an Integration Procedure or VlocityOpenInterface as a job.
- **[Vlocity Scheduled Job Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_scheduled_job_fields.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to create batch jobs, go to the Vlocity Scheduled Jobs tab. For each job you want to schedule, add a record by clicking **New**. Then specify the settings you need in the Vlocity Scheduled Job fields.