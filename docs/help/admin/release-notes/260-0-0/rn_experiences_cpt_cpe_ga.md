---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ac57228128a2fba4d5f83ca5fb7aa617a282b0ca841fb200cf31e1e227f2226
title: Create Custom Property Types and Editors for Lightning Web Components in Aura and LWR Sites (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_experiences_cpt_cpe_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_cpt_cpe_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ea016d54e312af43779a7910484419e4317ec7b323d55df87a61c31a3de2458
description: Make your custom Lightning web components highly configurable in Experience Builder by adding custom property editors and property types. This feature, which is now generally available, includes some changes since the beta release.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create Custom Property Types and Editors for Lightning Web Components in Aura and LWR Sites (Generally Available)

Make your custom Lightning web components highly configurable in Experience Builder by adding custom property editors and property types. This feature, which is now generally available, includes some changes since the beta release.

**Where:** This change applies to [Aura and LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Create custom property types using the new LightningTypeBundle, which supports updates. Previously, the ExperiencePropertyTypeBundle didn’t allow for updates.

To customize the editing experience specific to Experience Builder, create the editor.json file using the new format for LightningTypeBundle and place it within the experienceBuilder folder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_important.png)

Important For previous beta participants who created custom property types using the ExperiencePropertyTypeBundle, we recommend that you replace that bundle with the new LightningTypeBundle and redeploy the components.

#### See Also

- [_Lightning Web Components Developer Guide_: Create a Custom Property Editor or Type for a Custom Component in Experience Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-custom-property-editor-type.html)
- [_Lightning Web Components Developer Guide_: lightning\_\_PropertyEditor Target](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-property-editor.html)
- [_Lightning Types Developer Guide_: Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [https://help.salesforce.com/s/articleView?id=platform.lt\_intro.htm&type=5](https://help.salesforce.com/s/articleView?id=platform.lt_intro.htm&type=5&language=en_US)
- _Salesforce Help_: Lightning Types