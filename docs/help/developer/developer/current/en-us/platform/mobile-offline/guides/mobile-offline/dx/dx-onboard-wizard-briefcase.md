---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe6144c1100dc42d99adbd9b972722f775abcd4e14b826f5e25411d7bf704dc
title: Build a Briefcase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-onboard-wizard-briefcase.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard-briefcase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3ccd3a649db1fe83a5f82a32d659cbcf02192e941744581fdc916d78f19f804
products:
  - Mobile App
---

# Build a Briefcase

Briefcase Builder is how you choose which records are available offline for your users. It's important to think about your users and which records they need access to while offline. The Offline App uses and depends on a Briefcase to use when priming records for offline use.

![Briefcase Builder](https://developer.salesforce.com/media/mobile-offline/dx_onboard_briefcase.png)

The Onboarding Wizard takes you to the Briefcase Builder page in Salesforce Setup so you can configure a briefcase for your org.

Tips For Briefcase Use With Mobile Offline

- Consider grouping users into specific roles and choosing records that are relevant for that user group.
- Keep in mind that records that load on the Landing Page (Mobile Offline’s home page) rely on the Briefcase to populate the record details.
- Ensure that all records that appear on a users Landing Page are also in their Briefcase.

For more information on building a briefcase, see [Configure a Briefcase](https://help.salesforce.com/s/articleView?language=en_US&id=sf.briefcase_builder_create.htm&type=5) in the Salesforce Help.
