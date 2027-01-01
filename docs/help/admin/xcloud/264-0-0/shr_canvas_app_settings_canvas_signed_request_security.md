---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 244b3708095b152171b7bb9dedef668f261d941f7c08b53dc909f6e678bdb780
title: "Canvas App Settings: Canvas Signed Request Security Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_canvas_app_settings_canvas_signed_request_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_canvas_app_settings_canvas_signed_request_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee914dec809e52f932f1ab78b73e142f410a7f28dca95530113c7173c2a17cf
description: This security setting determines the authorization protocol for Canvas integrations.
products:
  - Security
release: "264"
---
# Canvas App Settings: Canvas Signed Request Security Control

This security setting determines the authorization protocol for Canvas integrations.

## Control Name

Connected Apps: Canvas App Settings: Canvas Signed Request Security

## Recommended Configuration

Access Method - Signed Request (POST) | OAuth Webflow (GET).

## Control Overview

This security setting determines the authorization protocol for Canvas integrations, where Signed Request (POST) provides a verifiable payload for pre-authorized users, and OAuth Webflow (GET) uses a redirection-based sequence for on-demand user authorization.

## Security Risk If Not Configured

Insecure implementation of Canvas access methods, specifically the unnecessary use of the GET-based OAuth webflow, leads to a session token theft risk due to the exposure of sensitive authentication parameters in plaintext URL strings and browser logs.

## Threat Scenarios

An attacker intercepts an unencrypted GET request or accesses browser history to harvest an active session identifier, later using the stolen token to impersonate the user within the Salesforce instance.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement cryptographically signed POST requests facilitates the exposure of sensitive session metadata in browser history or server logs, significantly increasing the probability of persistent account hijacking.

## Higher Risk When

When using the GET method for applications with administrative permissions, as it relies on user-level consent which can be bypassed or manipulated through social engineering.

## Low Risk When

When the GET method is restricted to low-sensitivity third-party tools that require explicit user approval, or when the organization enforces strict IP-range restrictions for the framed application.

## Business and Integration Considerations

While Signed Request (POST) is the secure standard for internal apps, the OAuth Webflow (GET) is appropriate for external "off-the-shelf" integrations where users must self-authorize or for client-side apps that lack a backend to verify cryptographic signatures.

## Recommended Remediation

Go to the Canvas App Settings for the Connected App and select Signed Request (POST) for all custom internal integrations to ensure sensitive data is transmitted within the request body rather than the URL.

## Security Health Review Guidance

Security Health Review identifies the use of Signed Request (POST) as a strongly recommended standard for high-assurance integrations to prevent the interception of authentication tokens while acknowledging the GET method for specific third-party self-authorization use cases.

#### See Also

- [Expose Your Connected App as a Canvas App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_canvas.htm&type=5&language=en_US)