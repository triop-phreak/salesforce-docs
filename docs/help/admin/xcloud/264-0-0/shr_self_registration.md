---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f56356c05158a0982dca4b18395a539fbb01a48c85053abe2917a61149d56793
title: Self-Registration Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_self_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_self_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c205a3847d5b3c1476fd6f4a9fa1d9f44080c7bbf2b28bd8a6aaaee353a30ae9
description: This control involves deactivating the self-registration feature and its associated Visualforce components to make sure that new site members can only be added through an authorized, administrator-led invitation process.
products:
  - Security
release: "264"
---
# Self-Registration Control

This control involves deactivating the self-registration feature and its associated Visualforce components to make sure that new site members can only be added through an authorized, administrator-led invitation process.

## Control Name

Self-Registration

## Recommended Configuration

Delete/Disable self-registration to invite new visitors to join the Experience Cloud site.

On the Visualforce Pages Setup page, **CommunitiesSelfReg** should not have profile assigned or Page Referenced and Not Available for Lightning Experience, Experience Builder Sites and Mobile App (Not Checked).

## Control Overview

This control involves deactivating the self-registration feature and its associated Visualforce components to make sure that new site members can only be added through an authorized, administrator-led invitation process.

## Security Risk If Not Configured

When self-registration is enabled or left active in the background, any person (or automated bot) on the internet can create a valid user account in your Salesforce org, bypassing your internal vetting and identity verification procedures.

## Threat Scenarios

An attacker uses a script to mass-register thousands of dummy accounts, which they then use to probe the internal site for vulnerabilities, scrape user directories, or launch a denial-of-service (DoS) attack on your license count.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Uncontrolled account creation leads to license exhaustion, data pollution, and an expanded attack surface, as every new "user" is a potential jumping-off point for exploiting object-level sharing rules.

## Higher Risk When

If the "CommunitiesSelfReg" Visualforce page is still assigned to profiles, as it remains a functional "backdoor" that can be reached via a direct URL even if the "Register" button is hidden on the UI.

## Low Risk When

If the site uses reCAPTCHA and a Self-Registration Handler (Apex) that requires manual admin approval before any newly registered account is actually activated.

## Business and Integration Considerations

Disabling self-registration shifts the burden of user onboarding to your internal team or an automated API-driven invitation system, which may increase administrative overhead but provides superior security governance.

## Recommended Remediation

Go to Login & Registration, uncheck "Allow customers and partners to self-register," and ensure the CommunitiesSelfReg Visualforce page is not referenced or accessible to any profiles.

## Security Health Review Guidance

Security Health Review identifies “invite-only" access as the primary defense against automated portal exploitation using self-registration, mandating that the "Self-Registration" window only be opened if there is a verified business necessity and a robust bot-detection strategy in place.

#### See Also

- [Self-Registration](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_use_cases.htm&type=5&language=en_US)