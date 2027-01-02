---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c0b43a447de0b00f9d7c2d372e62862c34ef8341c5374d6d50806a813c7cc53
title: Access or Permission Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-access.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 415a740130e87547c82cf8dd45b695ceb0981e84bde3ce67f97b4c9e1515bfcf
products:
  - Salesforce Platform
---

# Access or Permission Issues

Access and permission issues affect which pages and records your users see in the Salesforce app.

|Issue|Solution|
|-----|--------|
|If High Assurance session settings (multi-factor authentication) are enabled at the user profile level, users can’t access Visualforce content. Instead of Visualforce content, users see the error message "You can't view this page, either because you don't have permission or because the page isn't supported on mobile devices." This issue is exclusive to Salesforce for iOS and Salesforce for Android.|Disable High Assurance on the user profile and log in again. Enable High Assurance at the Salesforce connected app level instead of the user profile level to continue to enforce multi-factor authentication.|
|Experience Cloud site users can’t access Visualforce overrides on the convert action for leads in the app. Instead, they see the error message "You can't view this page, either because you don't have permission or because the page isn't supported on mobile devices."|Create a separate Visualforce action for converting leads using the same Visualforce page.|

