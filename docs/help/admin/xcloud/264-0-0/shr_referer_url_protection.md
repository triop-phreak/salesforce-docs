---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c56895a4bdefe526dc268223e0706a9e7250a0ef8b0a7b2efe3772f82b51c2c5
title: Referer URL Protection Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_referer_url_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_referer_url_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23dc6e93b61d7a69cce2faeda500ce2db37ef292f7db2d0874840003e452d261
description: The Referrer URL Protection control in Salesforce enables the Referrer-Policy HTTP header to regulate the amount of internal URL information shared with external websites.
products:
  - Security
release: "264"
---
# Referer URL Protection Control

The Referrer URL Protection control in Salesforce enables the Referrer-Policy HTTP header to regulate the amount of internal URL information shared with external websites.

## Control Name

Referrer URL Protection

## Recommended Configuration

- HTTP Referrer Policy - Select "strict-origin-when-cross-origin"

On the Session Settings Setup page, in the Referrer URL Protection section, select **Include Referrer-Policy HTTP Header** and set **HTTP Referrer Policy** to **strict-origin-when-cross-origin**.

## Control Overview

The Referrer URL Protection control in Salesforce (found under Session Settings) enables the Referrer-Policy HTTP header to regulate the amount of internal URL information shared with external websites when a user clicks a link or loads a resource. By selecting a secure policy such as "origin-when-cross-origin," the browser is instructed to provide only the Salesforce domain name to third-party sites, effectively masking sensitive data like Org IDs, record IDs, or session parameters contained in the full URL path.

## Security Risk If Not Configured

Not enabling Referrer URL Protection increases the risk of sensitive metadata leakage, as the browser may send the full Salesforce URL—including Org IDs, Record IDs, and private parameters—to external web servers whenever an outbound link is clicked or a third-party resource is loaded. This exposure allows external actors to log and analyze your internal data structures, which can be exploited for targeted phishing, social engineering, or mapping out protected internal record hierarchies.

## Threat Scenarios

An employee clicks an external link while viewing a sensitive financial record, causing the browser to send the full Salesforce URL—including the unique Record ID—to the destination web server's logs. A threat actor monitoring those logs uses this metadata to identify your internal record structures and launch a targeted spear-phishing attack that specifically references the private record the user was just accessing.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The primary risk impact is the unauthorized leakage of internal company identifiers and record-level metadata to external entities.

## Higher Risk When

The risk of metadata leakage is significantly amplified by the lack of warning or blocking External Redirection policy, which allows users to navigate directly to untrusted third-party sites without any alert that their session information is being shared.

## Low or No Risk When

To minimize the risk of metadata leakage when global Referrer URL Protection is not fully enabled, organizations can implement Trusted URLs for Redirects to block or warn users before they navigate to untrusted external domains.

## Business and Integration Considerations

Implementing strict Referrer URL Protection can disrupt external analytics, marketing trackers, or legacy third-party integrations that rely on parsing the full Salesforce URL path to identify specific records or maintain context during cross-domain navigation.

## Recommended Remediation

Enable the HTTP Referrer Policy with strict origin when cross origin.

## Security Health Review Guidance

Security Health Review inspects the Session Settings for Session Settings Referrer Policy to be configured with Strict-Origin - When-Cross-Origin to align with industry best practice.

#### See Also

- [Protect Sensitive Information in Your URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_settings_referrer_policy.htm&release=264.0.0&type=5 "To protect sensitive information in your URLs, such as an org ID, enable the referrer-policy HTTP header. When an action in Salesforce makes a request to another URL, the website receiving that request can see information about the origin. For example, when a Salesforce page loads an image, the website where the image lives can see the URL of that Salesforce page. And when you click a link, the website that you visit can see the URL of the Salesforce page where the link lives. The referrer-policy HTTP header controls how much of that URL, or referrer, is shared during that request.")