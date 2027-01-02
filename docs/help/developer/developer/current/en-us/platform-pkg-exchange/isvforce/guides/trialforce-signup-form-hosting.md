---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5b21f19d3c65360593350809596333eac9efd94cc7b06cd4e90978fac03c5e2
title: Choose a Sign-Up Form Hosting Option
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-signup-form-hosting.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-signup-form-hosting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 464cffe5553287ab0b33167eae2347bc13e0b005871e52ad147e4ffe3c7051a4
products:
  - AppExchange
---

# Choose a Sign-Up Form Hosting Option

The sign-up form serves as the registration page that prospective customers use to sign up for trials. Review and choose a hosting option for your sign-up form.

The SignupRequest API supports several HTML form hosting options. Choose one of the following:

- Node.js and React app hosted on Heroku

- Lightning component hosted on Experience Cloud site

- Visualforce page hosted on Sites

- Web-to-Lead form with Flow Builder

By default, the SignupRequest API is available only to authenticated calls. If you have a use case that requires unauthenticated calls, for example, making your sign-up form available to unauthenticated users, follow the pattern in the code sample.

```nolang
public with sharing class newTrialSignupController {
@auraEnabled
public static void getNewLead(Lead newLead, String templateId, String username, Boolean createLead, String domain) { }
// SignupCreation is an inner class without sharing. It runs in the system context
// and is used to handle SignupRequest calls for unauthenticated users.
public without sharing class SignupCreation {
public void createNewTrial(Lead newLead, String templateId, String username, String domain) {
}}}
```
