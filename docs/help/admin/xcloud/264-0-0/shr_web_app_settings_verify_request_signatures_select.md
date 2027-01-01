---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a112f8fbb221f0bf88b693dd076f87fd6bd3764bc7cbb7245906c1fc11ad9f4c
title: "Web App Settings: Verify Request Signatures - Select Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_web_app_settings_verify_request_signatures_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_web_app_settings_verify_request_signatures_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 942d935e9a4a25eb09702d2996902aaa3a0479379b5551772663cfef1a159d94
description: This security setting mandates that the platform validates the digital signature of every incoming SAML or OAuth request against a trusted public certificate to ensure that the sender is authentic.
products:
  - Security
release: "264"
---
# Web App Settings: Verify Request Signatures - Select Control

This security setting mandates that the platform validates the digital signature of every incoming SAML or OAuth request against a trusted public certificate to ensure that the sender is authentic.

## Control Name

Connected Apps: Web App Settings: Verify request signatures - Select

## Recommended Configuration

Web App Settings: Verify request signatures - Select.

## Control Overview

This security setting mandates that the platform validates the digital signature of every incoming SAML or OAuth request against a trusted public certificate to ensure that the sender is authentic.

## Security Risk If Not Configured

Failure to verify app request signatures for connected web apps lead to a risk of data tampering and unauthorized system changes via unvalidated requests that have been intercepted or modified.

## Threat Scenarios

An attacker intercepts an unencrypted authentication request and modifies the user identifier or permission claims to gain elevated access before the request reaches the Salesforce service provider endpoint.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to enforce signature verification facilitates the execution of unauthorized administrative actions and the potential exfiltration of sensitive records through manipulated integration parameters.

## Higher Risk When

When the connected application processes high-value financial transactions or when the organization permits the use of insecure HTTP channels for transmitting authentication metadata.

## Low Risk When

If the organization uses a certificate authority to issue short-lived signing keys and enforces mutual transport layer security for all API-level communication.

## Business and Integration Considerations

Implementing signature verification ensures the non-repudiation of all incoming requests, although it requires the external service provider to possess the computational overhead necessary to sign every outbound payload.

## Recommended Remediation

Go to the Web App Settings for the Connected App and select the checkbox to Verify Request Signatures while ensuring the correct verification certificate is active.

## Security Health Review Guidance

Security Health Review identifies the verification of request signatures as a strongly recommended standard to protect against request-replay and message-alteration attacks within federated identity environments.

#### See Also

- [Integrate Service Providers as Connected Apps with SAML 2.0](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_saml_sso.htm&type=5&language=en_US)