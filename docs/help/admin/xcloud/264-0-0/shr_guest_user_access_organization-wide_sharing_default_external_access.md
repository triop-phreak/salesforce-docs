---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63774dd7689e90195f13048649ba705f55756fe8d3ddab9610109c36f9b6b3c3
title: "Guest User Access: Organization-Wide Sharing Default External Access Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_guest_user_access_organization-wide_sharing_default_external_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_organization-wide_sharing_default_external_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f5ba05878e582ef988c8738af216efe58fe6dcc0d154b653a289c6ea0aecb63
description: This control sets the most restrictive baseline for record visibility for all external users for org, so that no data is shared by default unless authorized through sharing rules.
products:
  - Security
release: "264"
---
# Guest User Access: Organization-Wide Sharing Default External Access Control

This control sets the most restrictive baseline for record visibility for all external users for org, so that no data is shared by default unless authorized through sharing rules.

## Control Name

Guest User Access: Organization-Wide Sharing Default External Access

## Recommended Configuration

Sharing Settings>Organization Wide Sharing Default Edit>Set Default External Access to Private.

## Control Overview

This control sets the most restrictive baseline for record visibility for all external users for org, so that no data is shared by default unless authorized through sharing rules.

## Security Risk If Not Configured

When external access is set to a public level, any unauthenticated guest or external partner can view or modify records they do not own, bypassing the principle of least privilege.

## Threat Scenarios

An anonymous internet user goes to a public-facing portal and successfully views a list of all internal customer contacts or support cases because the underlying object sharing was left open to the public.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Maintaining permissive external defaults leads to the unintended disclosure of sensitive data, resulting in potential legal liabilities and a breach of data privacy regulations.

## Higher Risk When

If the org-wide defaults for objects containing sensitive data (for example, financial information or personally identifiable information) are set to public read or write for the external user community.

## Low Risk When

If the company has already implemented restrictive object-level permissions that prevent external profiles from accessing the data even if the sharing model is open.

## Business and Integration Considerations

Moving to a private sharing model requires a thorough audit of existing business processes to make sure that legitimate external users still have the necessary sharing rules in place to perform their work.

## Recommended Remediation

Go to Sharing Settings in Setup, click Edit in the Organization-Wide Defaults section, and update the Default External Access column to Private for all relevant objects.

## Security Health Review Guidance

Security Health Review identifies a private external sharing model as a foundational security requirement, mandating that all external data visibility be explicitly granted rather than inherited through broad default settings.

#### See Also

- [Set Your External Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_owd_external_setting.htm&type=5&language=en_US)