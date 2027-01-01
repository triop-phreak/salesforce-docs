---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e2c52d9049b088c00a9e8b9adeacf2330bb1b60178ea5620a09885235f72f35
title: Anonymize Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b650e8991c124e48d075876535776966634dc4f03cace77c52617067036f722
description: Review the limitations that affect the Salesforce data environment before you start working with Anonymize.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Anonymize Limitations

Review the limitations that affect the Salesforce data environment before you start working with Anonymize.

## Person Account Object Limitation

The Person Account object has the Name field, which is read-only and can't be anonymized. It is recommended to anonymize both the First name and the Last name fields and to skip the Name field.

## User Object Fields Limitation

These User object fields display in an anonymize template but can't be anonymized:

- Email field is not supported for anonymization to prevent causing the automatic sending of confirmation emails.
- Username field is not supported for anonymization to allow users to continue logging in using their existing username.

## Unsupported Objects

The Anonymize application doesn't support anonymizing the following objects:

- Group
- Queue
- VoiceCall
- big objects
- external objects