---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a543f728bfc98a981b14f338f44a9883a0208fc24a15af8e3dc166776634510
title: Why Your UI Matters—Open CTI for Salesforce Classic vs. Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-intro-lightning-vs-classic.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-intro-lightning-vs-classic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 104b0202f03673681f9d5ddadb2374180ca43040ee649f6e3c96042a8c3f4353
products:
  - Service Cloud
---

# Why Your UI Matters—Open CTI for Salesforce Classic vs. Lightning Experience

The way you implement Open CTI depends on your org’s user interface. There are separate Open CTI APIs for Salesforce Classic and Lightning Experience.

**important:** Open CTI is in maintenance mode and is scheduled for retirement in February 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created orgs. To ensure long-term compatibility and access to the latest innovations, we recommend transitioning your development efforts to Salesforce Voice. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1), [learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm), and [developer migration guide](https://developer.salesforce.com/docs/service/api-cti/guide/migrate-cti.html).


**note:** You can’t swap the two Open CTI APIs in custom JavaScript code because they behave and function differently. Make sure that you think about where you want to implement your CTI system before you begin developing.

## What’s the difference between the two Open CTI APIs?

- You connect to the API differently.


    - In Salesforce Classic

        - :     `/support/api/`66.0`/interaction.js`


    - In Lightning Experience

        - :     `/support/api/`66.0`/lightning/opencti_min.js`

- The input syntax for methods is different.


    - In Salesforce Classic

        - :     Input example:

          ```javascript
          sampleMethod(VAR1,VAR2…)
          ```


    - In Lightning Experience

        - :     Input example:

          ```javascript
          sampleMethod({
          	arg1 : VALUE1,
          	arg2 : VALUE2,
          	...
          })
          ```

- The two APIs provide similar methods, but a few methods behave differently. The input and output for methods can be different.

## Which Open CTI API do I use?

Remember that the APIs can’t be swapped. If your users plan to switch between user interfaces, make sure that they understand that the CTI system might behave or function differently depending on what user interface they’re working in.

- Use Open CTI for Salesforce Classic if...

  - :

    - You want to make calls using a softphone in Salesforce Classic
    - You want to make calls using a softphone in a Salesforce Classic console app

* Use Open CTI for Lightning Experience if...

  - :

    - You want to make calls using a softphone in Lightning Experience
    - You want to make calls using a softphone in a Lightning Experience console app

## Are there any setup considerations?

To make calls in Lightning Experience, complete the following.

- Create a Lightning app and add the Open CTI Softphone to your utility bar.
- In the call center definition file, the `reqSalesforceCompatibilityMode` item must be set to `Lightning` or `Classic_and_Lightning`.

Open CTI for Lightning Experience works only in Lightning apps—it doesn’t work in Salesforce Classic apps. Even though you can view Salesforce Classic apps in Lightning Experience, those apps are still Classic apps under-the-covers. To check if your app is a Lightning app, use the App Manager in Setup.

If you want your Open CTI implementation to work in Lightning Experience and in a console in Salesforce Classic, develop a unique implementation that uses both Open CTI for Salesforce Classic and Lightning Experience.
