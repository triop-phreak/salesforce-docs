---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7534abbb17b84a9a8f574b4490a197106acf00eaa645ad83d066c2a6a2eb0eb6
title: "External Client Apps Creation with Metadata API: Restrict External Client App Creation Using Metadata API Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_external_client_apps_creation_with_metadata_api_restrict_external_client_app_creation_using_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_apps_creation_with_metadata_api_restrict_external_client_app_creation_using_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22e10e34bde488de39675870a254d74e5a3d3688f2b4e9da64113eccda9823a6
description: This security setting restricts the ability to define and deploy External Client App metadata through the Metadata API to only authorized developers and administrators.
products:
  - Security
release: "264"
---
# External Client Apps Creation with Metadata API: Restrict External Client App Creation Using Metadata API Control

This security setting restricts the ability to define and deploy External Client App metadata through the Metadata API to only authorized developers and administrators.

## Control Name

External Client Apps: External Client Apps Creation with Metadata API: Restrict External Client App Creation using Metadata API

## Recommended Configuration

Restrict Developers who can create external client apps in Salesforce Setup or programmatically using Metadata API.

## Control Overview

This security setting restricts the ability to define and deploy External Client App metadata through the Metadata API to only authorized developers and administrators.

## Security Risk If Not Configured

Uncontrolled programmatic creation of external client apps for developers leads to the expansion of unmonitored shadow integrations that bypass established security governance and company architectural reviews.

## Threat Scenarios

A developer programmatically deploys a new integration with high-privilege OAuth scopes to a production environment without undergoing a formal security assessment, creating a persistent and hidden backdoor for data access.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to restrict metadata-driven app creation facilitates the growth of an unmanaged application ecosystem, making it impossible for security teams to maintain an accurate inventory of third-party access points.

## Higher Risk When

When broad Metadata API permissions are granted to third-party contractors or when the org lacks an automated deployment pipeline that enforces mandatory security scanning.

## Low Risk When

If the org uses a restricted profile model that denies metadata write access by default and requires all configuration changes to pass through a centralized version control system.

## Business and Integration Considerations

Implementing this restriction makes sure that all new integrations are aligned with corporate compliance standards, although it may require updates to developer workflows and continuous integration scripts.

## Recommended Remediation

Go to the System Permissions within the relevant Profiles or Permission Sets and make sure that only authorized users possess the permission to create or update External Client App metadata via the API.

## Security Health Review Guidance

Security Health Review identifies the restriction of programmatic app creation as a strongly recommended standard to maintain centralized oversight and prevent the proliferation of shadow integrations within the Salesforce instance.

#### See Also

- [External Client Apps Creation with Metadata API](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_apps_creation.htm&type=5&language=en_US)