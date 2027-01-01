---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8093e7bec7201eead31f9f2c68b72f047b50e7fbd975a16159f5c72774cbfb9e
title: Prevent Upload of Attachment with High-Risk Type Files Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_prevent_upload_of_attachment_with_high_risk_type_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_prevent_upload_of_attachment_with_high_risk_type_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3454634f9704ab706908ccdceff666bdd72ac5f4355e8a0f8f75c28db4789aa5
description: Blocks upload of executable and high-risk file types (HTML, HTM, JS, EXE, and so on) as Attachments, Documents, or ContentVersion records, preventing stored XSS and malware distribution through Salesforce files.
products:
  - Security
release: "264"
---
# Prevent Upload of Attachment with High-Risk Type Files Control

Blocks upload of executable and high-risk file types (HTML, HTM, JS, EXE, and so on) as Attachments, Documents, or ContentVersion records, preventing stored XSS and malware distribution through Salesforce files.

## Control Name

File Upload and Download Security (Prevent upload of attachment with high-risk type files)

## Control Overview

Blocks upload of executable and high-risk file types (HTML, HTM, JS, EXE, and so on) as Attachments, Documents, or ContentVersion records, preventing stored XSS and malware distribution through Salesforce files.

## Description

Org-wide setting in Setup>Security>File Upload and Download Security filters file extensions at upload time. Supports HTML upload blocking specifically for Experience Cloud portals and classic file storage.

## Recommended Configuration

On the File Upload and Download Security Setup page, click **Edit**, and select **Don't allow HTML uploads as attachments or document records**.

## Security Impact

Eliminates primary vector for client-side attacks (XSS via HTML attachments, JavaScript execution in Content distributions); protects both Salesforce users and external recipients from malicious files.

## Business Impact

Maintains legitimate document workflows while blocking only dangerous types. No user training required. Supports compliance requirements for secure file sharing.

## Security Risk If Not Configured

Unrestricted upload of high-risk file types (HTML/JS) as attachments or document records enables persistent XSS and malware persistence within Salesforce.

## Threat Scenarios

Significant risk of malware and malicious executable uploads, creating endpoint compromise risk; attackers upload HTML/JS files disguised as documents that execute when previewed/downloaded, compromising user browsers/sessions.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

External/Community users amplify the risk; legitimate HTML use cases (invoices, reports) require ContentVersion or alternative storage; antivirus scanning recommended as defense-in-depth.

## Higher Risk When

Experience Cloud and Community portals enabled, external file sharing active, custom file upload components, or high executive/customer file upload volume.

## Low Risk When

Internal users only, strict Content security policies, Files disabled, or comprehensive antivirus/EDR deployed on endpoints.

## Business and Integration Considerations

Test legitimate file types post-configuration; combine with CSP headers and Lightning Locker for comprehensive client-side protection.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

All users with file upload permissions, Experience Cloud portal users, security teams monitoring upload patterns, compliance officers verifying secure file handling.

#### See Also

- [File Type Security](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&type=5&language=en_US)