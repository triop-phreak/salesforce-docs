---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1243ae713f90ee3996cdcb286ac516bf8e50187d714380a29522975b5701f013
title: GET /hub/v1/approvals-v2/settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getApprovalSettings.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_approvals/getApprovalSettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: facd7146521cc30dd86a9dc8e4c22ae53a80608a203c09adf3f97326c67d182e
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/approvals-v2/settings

## Overview

Retrieves the approvals settings based on the current user context.

## Responses

| Result | Reason                                                     | Name                                                  | Type | Description |
| ------ | ---------------------------------------------------------- | ----------------------------------------------------- | ---- | ----------- |
| 200    | Response includes approvals settings for the current user. |
| key    | string                                                     | Key for the EnableEmailApprovals setting              |
| value  | string                                                     | True/false value for the EnableEmailApprovals setting |
