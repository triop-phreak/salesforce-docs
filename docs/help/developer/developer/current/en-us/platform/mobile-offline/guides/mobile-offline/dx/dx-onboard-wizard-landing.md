---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c36da2648030e305c8c47ffabafb9ca060e8524ee58fa1c3c970c4221e90826
title: Select a Landing Page Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-onboard-wizard-landing.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-landing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61854a76fbaba20e429487cdb090af706d024bb48aef79b8a4f4a41b7fa90b8c
products:
  - Mobile App
---

# Select a Landing Page Template

The Landing Page is the Mobile Offline home page for the Salesforce Mobile App. When a user logs into the Salesforce Mobile App offline experience, the landing page is the first thing they see. This page is intended to give access to the user’s most important records and allow them to quickly and easily take relevant actions.

The landing page can be customized to meet user needs, using both out-of-the-box and custom objects, and Lightning global quick actions. It’s configured as a static resource file in JSON format.

![Landing page](https://developer.salesforce.com/media/mobile-offline/dx_onboard_landing.png)

**note:** Only one landing page layout is allowed per org.

## Landing Page Templates

You can use the Onboarding Wizard to select a preconfigured landing page template that best fits your use case. The Onboarding Wizard copies the landing page JSON file (based on the chosen template) into the Offline App Starter Kit `staticresources` folder. Locate and update the `landing_page.json file` to build a customized offline app experience.

![Landing page template picker](https://developer.salesforce.com/media/mobile-offline/dx_onboard_template_picker.png)

Each landing page template has specific objects and quick actions.

- Default

  - Accounts
  - Contacts
  - Opportunities

- Case Management

  - New Case action
  - 5 most recent Cases
  - 5 most recent Accounts
  - 5 most recent Contacts

- Healthcare

  - BarcodeScanner action
  - New Visit action
  - New Visitor action
  - Visit object

- Retail Execution

  - New Opportunity action
  - New Lead action
  - New Account action

For more information on updating the `landing_page.json` file, see [Customize The Landing Page](https://help.salesforce.com/s/articleView?language=en_US&id=sf.salesforce_app_plus_offline_landing_page.htm&type=5) in the Salesforce Help.
