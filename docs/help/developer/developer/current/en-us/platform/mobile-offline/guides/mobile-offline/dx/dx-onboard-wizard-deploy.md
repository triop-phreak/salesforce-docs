---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fb077fe48875de8132e6918cb6edc004ecf7ba24759aa8320e3526fd80c95db
title: Deploy Your Configurations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-onboard-wizard-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac2dc0d5405b97e40cbd47bf188f0f159f84414c3c5bbf7b19bf9e756679c1c
products:
  - Mobile App
---

# Deploy Your Configurations

Before you can run a quick action based on a Lightning web component, you need to deploy the relevant code artifacts to your org. Components and quick actions can be deployed using the Onboarding Wizard or manually with Visual Studio Code.

![Onboarding wizard deploy source to org](https://developer.salesforce.com/media/mobile-offline/dx_onboard_deploy.png)

In Visual Studio Code, right-click on a component or quick action and select **SFDX Command: Deploy Source to Org**. This action pushes your Offline Starter Kit project configurations for the LWC Quick Actions upstream to the Salesforce org that’s connected via your Visual Studio Code development environment.

![Deploy source to org](https://developer.salesforce.com/media/mobile-offline/dx_onboard_deploy_2.png)

**note:** You might need to clear caches, and quit and restart the app before changes to LWCs are active.
