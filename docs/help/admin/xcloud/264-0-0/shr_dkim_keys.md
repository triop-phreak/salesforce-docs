---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0899f3f9bdcf86dde93cc50ac2c2ea507c6cf33f48709e61ec0ab081345d9c65
title: DKIM Keys Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_dkim_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_dkim_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d919d5ea0a1ccf095127fd495b9578e7b21fe118035b8cbab5864c1a3ad565
description: A digital signature mechanism that validates that outbound emails originated from your Salesforce‑hosted org and have not been altered in transit, supporting email authenticity and spam‑filter enforcement.
products:
  - Security
release: "264"
---
# DKIM Keys Control

A digital signature mechanism that validates that outbound emails originated from your Salesforce‑hosted org and have not been altered in transit, supporting email authenticity and spam‑filter enforcement.

## Control Name

DKIM Keys

## Control Overview

Digital signature mechanism that validates that outbound emails originated from your Salesforce‑hosted org and have not been altered in transit, supporting email authenticity and spam‑filter enforcement.

## Description

DKIM (DomainKeys Identified Mail) uses a cryptographic key pair: Salesforce generates a private key stored in the org, and you publish a matching public key as a DNS TXT record; mail servers then verify signatures on emails sent from Salesforce (for example, notifications, marketing emails, or Apex‑driven messages).

## Recommended Configuration

Set up DKIM Keys in 'Manage DKIM Keys' to sign outbound emails that your company sends. Create a key for each sending domain, generate the DNS record, publish it with your DNS provider, and activate the key in Salesforce after confirming propagation.

## Security Impact

Improves email trustworthiness, reduces deliverability problems, and helps prevent spammers or attackers from spoofing your domains and sending phishing messages that appear to come from Salesforce‑powered senders.

## Business Impact

Enhances email deliverability and sender reputation, reduces the chance that legitimate emails land in spam folders, and supports brand‑protection and compliance messaging requirements.

## Security Risk If Not Configured

Missing outbound email authentication using DKIM keys makes it easier for attackers to forge emails that appear to come from your org, increasing phishing and spoofing risk.

## Threat Scenarios

Increases risk of failure to authenticate email messages, allowing email spoofing and phishing attacks; for example, attackers impersonate your org in password‑reset or billing alerts, tricking users into disclosing credentials or making fraudulent payments.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Impact is higher for orgs that send notifications to customers, employees, or partners, and for sending domains used in sensitive workflows (finance, HR, customer‑support).

## Higher Risk When

You use custom domains for outbound email, send high‑volume or high‑impact emails (marketing, alerts, contracts), or operate in sectors where email‑based fraud is common.

## Low Risk When

You only use test or sandbox systems without external recipients, limit outbound email to internal notifications, or rely on a separate, tightly controlled email gateway.

## Business and Integration Considerations

Strongly recommended for any production org sending outbound email. Coordinate with your DNS and email‑admin teams to ensure correct key‑rotation and DNS‑record maintenance.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

System admins responsible for email settings, IT security teams, email‑marketing or communications teams, and any stakeholders affected by email deliverability or brand‑fraud incidents.

#### See Also

- [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.")