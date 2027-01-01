---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7a19c7879c0a147c399b04a5590c6a47af68e7ab1663e88a7c377a92ee6e3e3
title: Maintain Data Integrity with MultiEdit API Validation and Pricing Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cpq_ensure_data_integrity_with_multiedit_api_validation_and_pricing_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_ensure_data_integrity_with_multiedit_api_validation_and_pricing_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcce09ae94e3ad8325358d03d19a7582e39b27ae649e2cbe2d1174847aec9251
description: Provide an elevated user experience by halting database updates when validation or pricing errors occur during MultiEdit API execution. The MultiEditStrictValidationMode setting maintains quote accuracy and protects revenue. The API checks when pricing calculations or validation rules fail, and returns a detailed error payload. You can adopt this error-handling behavior at your own pace without breaking existing user integrations. The API posthook implementation supports adding a custom message to the list of messages, if required.
products:
  - Cross Cloud
release: "264"
---
# Maintain Data Integrity with MultiEdit API Validation and Pricing Checks

Provide an elevated user experience by halting database updates when validation or pricing errors occur during MultiEdit API execution. The MultiEditStrictValidationMode setting maintains quote accuracy and protects revenue. The API checks when pricing calculations or validation rules fail, and returns a detailed error payload. You can adopt this error-handling behavior at your own pace without breaking existing user integrations. The API posthook implementation supports adding a custom message to the list of messages, if required.

**Where:** This change applies to Lightning Experience in all editions with the Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.

**How:** From CPQ Configuration Setup, turn on MultiEditStrictValidationMode.