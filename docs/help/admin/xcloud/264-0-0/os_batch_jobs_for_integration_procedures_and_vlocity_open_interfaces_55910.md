---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b83dfc04e831225c6e36b3cd87014b93de5ab1044db94a2f38fc56bba7b6390a
title: Batch Jobs for Integration Procedures and Vlocity Open Interfaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_batch_jobs_for_integration_procedures_and_vlocity_open_interfaces_55910.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_batch_jobs_for_integration_procedures_and_vlocity_open_interfaces_55910.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 488e9b96ce7dc9a725fd95189e2b78fd47e209631daba31aac0bc6fe98272d43
description: The Vlocity batch framework lets you run an Integration Procedure or VlocityOpenInterface on a schedule. Typical use cases are a recurrent billing cycle or a scan for insurance policies that come up for renewal in the next 60 days. When a job is run, it sends its input to an Integration Procedure or Apex method that processes the records.
products:
  - Omnistudio
release: "264"
---
# Batch Jobs for Integration Procedures and Vlocity Open Interfaces

The Vlocity batch framework lets you run an Integration Procedure or VlocityOpenInterface on a schedule. Typical use cases are a recurrent billing cycle or a scan for insurance policies that come up for renewal in the next 60 days. When a job is run, it sends its input to an Integration Procedure or Apex method that processes the records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Batch Actions and Scheduled Jobs are available in Omnistudio if the Omnistudio package was installed before the Salesforce Industries package was installed. See [OmniStudio-First Side-by-Side Package Installation Results](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_first_side_by_side_package_installation_results.htm&type=5&language=en_US).

The input can be one of the following:

- Null: The Integration Procedure or VlocityOpenInterface finds data using its Actions or methods.
- SOQL query: The result of a static query is the input.
- JSON data with merge fields: The Integration Procedure is called by a business process that has contextual data, such as an Omniscript, and is queued immediately rather being scheduled.

To define the jobs to be run, you add records to the Vlocity Scheduled Job custom object. To launch scheduled jobs, you can:

- Run the Vlocity batch framework
- Launch jobs programmatically

The following sections describe these tasks in detail.

- **[Batch Framework Initialization](https://help.salesforce.com/s/articleView?id=xcloud.os_batch_framework_initialization_55937.htm&release=264.0.0&type=5)**  
    The Vlocity batch framework launches the jobs that are defined in the Vlocity Scheduled Job custom object. To start the Vlocity batch framework, you must execute Apex code, which creates an instance of the framework and invokes its start method.
- **[Programmatic Job Invocation](https://help.salesforce.com/s/articleView?id=xcloud.os_programmatic_job_invocation_55948.htm&release=264.0.0&type=5)**  
    Use VlocityBatchFramework methods to start scheduled jobs with a Data Source Type of Query. You can start all jobs, multiple jobs, or a single job. You can also invoke an Integration Procedure or VlocityOpenInterface as a job.