---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03a2fc31ef45b2c693dc0ede50fc79a53eb2168023c23af13adea83017510751
title: DeployDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-deploydetails.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-deploydetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 338ff4caf9232dc84c64939b9e8d5aa0b792319934104cae2c5abeb7b18b9372
products:
  - Salesforce Platform
---

# DeployDetails

A complex type that contains detailed XML for any compile errors reported in the asynchronous request defined by a ContainerAsyncRequest object. Replaces the JSON field `CompilerErrors` in Tooling API version 31.0 and later.

## Fields

### componentFailures

- **Type**: string
- **Description**: The line number, component name and a short description for any compile errors. For example:

  

  ```xml
  <DeployDetails>
      <componentFailures>
          <lineNumber>5</lineNumber>
          <fullName>myApex</fileName>
          <problem>invalid name 'abc'</problem>
      </componentFailures>
      <componentFailures>
          <lineNumber>10</lineNumber>
          <fullName>myApex2</fileName>
          <problem>invalid type 'hello'</problem>
      </componentFailures>
  </DeployDetails>

  ```
