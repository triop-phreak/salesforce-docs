---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0bb93378daf43c536da7c9d6a734d067ee4f42849fdb96db5b2a83ace2dd7a13
title: VerificationAction Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_Auth_VerificationAction.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Auth_VerificationAction.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ec70b41e0f236267d8a8d809888d5ce0e32bb22b2f8c627088b22aeae08b15b
description: Indicates the method that you use to send a one-time password (OTP) to a user during the headless passwordless login flow.
---
# VerificationAction Enum

Indicates the method that you use to send a one-time password (OTP) to a user during the headless passwordless login flow.

## Usage

Use this enum to specify the user's method of receiving a one-time password when you implement the Auth.HeadlessUserDiscoveryHandler interface.

## Enum Values

The following are the values of the Auth.VerificationAction enum.

| Value | Description |
| --- | --- |
| EMAIL | Indicates that the user is verifying their identity with email. |
| SMS | Indicates that the user is verifying their identity with SMS. |