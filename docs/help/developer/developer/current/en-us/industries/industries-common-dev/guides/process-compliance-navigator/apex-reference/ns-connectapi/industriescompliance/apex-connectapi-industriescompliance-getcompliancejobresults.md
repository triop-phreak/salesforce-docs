---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42ee3b1bafda125e386704defc6d82679c2f93e6355dae2d71eed30d2c2218ad
title: getComplianceJobResults(jobId, pageSize, offset)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-getcompliancejobresults.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-getcompliancejobresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afd25dd2d0ed01b5dfd87a8ce3f2b452b467557ec8a6de16cbfafb1929b6589c
products:
  - Industry Solutions
---

# `getComplianceJobResults(jobId, pageSize, offset)`

Get the compliance job results for a specific job.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ComplianceJobStatusRepresentation getComplianceJobResults(String jobId, Integer pageSize, Integer offset)`


## Parameters

- _jobId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the compliance evaluation job to get the details for.

- _pageSize_

  - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

    Number of results that are displayed per page.

- _offset_

  - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

    Number of records that are skipped before returning results.

## Return Value

Type: [ConnectApi.ComplianceJobStatusRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-compliance-job-status.md)

## Usage

You need Compliance User permission set to use this method.

## Example



```apex

public class JobStatus {
  public void getJobStatus() {
    String jobId = '<JOB ID>';
    Integer pageSize = 10;
    Integer offset = 0;

    // Call API
    ConnectApi.ComplianceJobStatusRepresentation response =
      ConnectApi.IndustriesCompliance.getComplianceJobResults(jobId, pageSize,
      offset);
    System.debug('Response**********' + response);
  }
}

// Execute the method
JobStatus jobStatus = new JobStatus();
jobStatus.getJobStatus();

```
