---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f34804864e0b060db798e4bc556960d3e6ef521313dc1f442c957f4e7a42dc27
title: Configure the Offline Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-onboard-wizard-use.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 190d65a80e81e95b821e6054b86652620c2b51882ace3429d0a36795e75a88be
products:
  - Mobile App
---

# Configure the Offline Experience

In this section, we provide supplemental information on configuring your offline experience.

For more detailed information, see about the [Salesforce Offline App Onboarding Wizard Visual Studio Code Extension](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-mobile).

1.  [Build a Briefcase](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-briefcase.md)


    Briefcase Builder is how you choose which records are available offline for your users. It's important to think about your users and which records they need access to while offline. The Offline App uses and depends on a Briefcase to use when priming records for offline use.

2.  [Select a Landing Page Template](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-landing.md)


    The Landing Page is the Mobile Offline home page for the Salesforce Mobile App. When a user logs into the Salesforce Mobile App offline experience, the landing page is the first thing they see. This page is intended to give access to the user’s most important records and allow them to quickly and easily take relevant actions.

3.  [Generate and Configure LWC Quick Actions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-lwc-qa.md)


    The Onboarding Wizard can generate missing LWC quick actions based on the sObjects that are configured in your landing page template selection.

4.  [Deploy Your Configurations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-deploy.md)


    Before you can run a quick action based on a Lightning web component, you need to deploy the relevant code artifacts to your org. Components and quick actions can be deployed using the Onboarding Wizard or manually with Visual Studio Code.

5.  [Add LWC Quick Actions to Mobile Layouts](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-add-lwc-qa.md)


    For a quick action to appear in the action bar of a record view, it must be assigned to the main page layout for the record's object type.
