---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 944a071eb7e542ca26de9ec5f8eb9b14a6ef0908e66be6de607724edb39221db
title: Example Responses to False Positives in Checkmarx Scan Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-example-checkmarx-scan.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-example-checkmarx-scan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05506333020a06db34ece9b30fb1d1440909cafdab61954e276215ac8a78d8f0
products:
  - AppExchange
---

# Example Responses to False Positives in Checkmarx Scan Results

The following example shows how to document your responses to false positives resulting from a Checkmarx scan. The example is in tabular format, but you can use whatever format suits the reporting of your information.

|Reported Vulnerability|Location|Response|
|----------------------|--------|--------|
|FLS Update|Paths 1–17|We implemented and called the AuthManager class to check these paths for us or throw an error. You can see that in `ControllerFile.cls` on lines 241, 245, and 249.|
|FLS Update|Paths 18–24|Have been fixed and are valid.|
|FLS Update|Paths 25, 26, and 30|Are against our custom object UsageLog__c and not intended for user consumption. They are never exposed to users directly.|
|FLS Update|Paths 27–29|Must update the Account.NumberRelatedIssues__c field to appropriately count the new object created, irrespective of user input.|
|Sharing Violation|BatchCleanData.cls|We minimized the functions that this class calls to only the minimum set that requires `without sharing`.|
|Sharing Violation|LightningController.cls|Changed declaration to `with sharing`.|
|Sharing Violation|GlobalIssueReporting.cls|Changed to use`inherited sharing` because we don't know which context our calling class requires.|
|Stored XSS|Issue.page file: paths 1–3|reportIssueList is a list of objectID + ' ' + integers. It poses no XSS risk.|
|Stored XSS|Issue.page file: path 4|Fixed by removing `escape=”false”`.|
|Stored XSS|Issue.page|We sanitized usageLog in JavaScript using the Salesforce SecureFilters library.|

