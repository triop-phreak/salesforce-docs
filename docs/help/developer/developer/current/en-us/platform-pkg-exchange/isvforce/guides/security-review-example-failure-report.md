---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e68b2eb377bab468c61fc17b447efc206b30d493316f058bed0b1f5640f90d73
title: Example Responses to False Positives in a Security Review Failure Report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-example-failure-report.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-example-failure-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5a7c583e2859f70d2caf0c8e8da6ed01cccedb1707e9f1b3246dba3e02265e0
products:
  - AppExchange
---

# Example Responses to False Positives in a Security Review Failure Report

The following example shows how to document your responses to false positives listed in a Salesforce security review failure report. It’s written to support a retest submission.

|Reported Vulnerability|Location|Response|
|----------------------|--------|--------|
|Insecure Software Version|jQueries|Updated.|
|Insecure Software Version|moment.js|No user input flows into moment parsing. User input flows only to Salesforce Date fields.|
|Insecure Storage of Sensitive Data|UserConfig_c.object|The apiKey__c field is encrypted before setting with the encryption key, which is stored in a protected custom setting.|
|Insecure Storage of Sensitive Data|IssueInvite_c.object|The password__c field is a support-agent selected password to share resources publicly with the internet. It’s not a user-owned secret.|
|Insecure Storage of Sensitive Data|APIManagement_c.object|We deprecated this custom setting, but it’s impossible to delete custom setting definitions from managed packages.|
|Insecure Storage of Sensitive Data|AuthManager.cls|The credentials in comments are only example credentials. They do not authenticate to any development or production system.|
|Stored XSS|https://content.saslesforce.partner.com|We spoke to Jane Doe at Salesforce during office hours on Feb. 1, 2020. This URL is linked to a nonsensitive content domain. The URL has no session data to access back-end information. We were told that this finding could be a false positive.|

