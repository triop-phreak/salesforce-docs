---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a52cd9389073c0b6ef172ed11b1df51c55c2fd9a9ffbb7a5744cb1ef0df59d0f
title: Prevent Download of Custom File Types Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_prevent_download_of_custom_file_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_prevent_download_of_custom_file_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d1d6237ebf9f415a91eeae0fb37a352b25c1da1f8c79685b942ca6785c340c
description: Organization‑level control that blocks users from downloading specified high‑risk or sensitive file extensions stored as ContentVersion records, preventing abusive or unintended downloads of dangerous or regulated file types.
products:
  - Security
release: "264"
---
# Prevent Download of Custom File Types Control

Organization‑level control that blocks users from downloading specified high‑risk or sensitive file extensions stored as ContentVersion records, preventing abusive or unintended downloads of dangerous or regulated file types.

## Control Name

File Upload and Download Security (Prevent download of custom file types)

## Control Overview

Organization‑level control that blocks users from downloading specified high‑risk or sensitive file extensions stored as ContentVersion records, preventing abusive or unintended downloads of dangerous or regulated file types.

## Description

When enabled, Salesforce checks the file extension at download time and denies access if the type is in the restricted list defined under File Upload and Download Security. This applies to files attached to records, related lists, and Experience Cloud portals.

## Recommended Configuration

On the File Upload and Download Security Setup page, click **Edit**, and select **Download custom file types as attachments**. Define a custom list that includes high‑risk extensions such as .exe, .scr, .zip, .bat, or other sensitive file types your company considers out‑of‑policy.

## Security Impact

Reduces the risk that an attacker or insider can use a Salesforce‑backed user session to exfiltrate malware payloads, sensitive documents, or other regulated data via the file‑download mechanism.

## Business Impact

Helps maintain compliance with internal and external data‑handling policies, supports separation of duties for document access, and limits exposure without disrupting core document workflows for allowed file types.

## Security Risk If Not Configured

Unrestricted download of customer file types as attachments allows unauthorized users or compromised accounts to retrieve sensitive or high‑risk files, increasing the likelihood of data exfiltration and malware distribution.

## Threat Scenarios

Risk of unauthorized retrieval of sensitive file types, increasing data exfiltration risk. For example, an insider or compromised external partner downloads confidential contracts, designs, or PHI‑containing archives through the Salesforce UI instead of a properly audited document‑management system.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The impact is highest when combined with broad file‑sharing permissions, multiple external portals, or high‑value data assets; companies must balance security with legitimate business‑use cases for certain file types.

## Higher Risk When

Experience Cloud portals or external communities allow file access, many users have broad “View All Files”–like permissions, or you store sensitive projects, designs, or regulated data as attachments.

## Low Risk When

File sharing is restricted to internal users only, sensitive data is stored outside Salesforce, and strict sharing rules and monitoring are already in place for file objects.

## Business and Integration Considerations

Must Have for any org that stores sensitive or high‑risk files. Make sure the list of blocked types aligns with your DLP and information‑security policies, and test changes in a sandbox to avoid breaking legitimate workflows.

## Security Health Review Guidance

Must have.

## Who Is Impacted

Users who can download files attached to Salesforce records, Experience Cloud portal users, system administrators managing file policies, security and compliance teams responsible for data‑exfiltration controls.

#### See Also

- [Configure File Upload and Download Security Settings](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&type=5&language=en_US)