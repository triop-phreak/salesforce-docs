---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4946fb0d5eb7eda9847d1bfac65b4a4ef88bfcfd375ba565932ec195eeff4b50
title: Apply an Expiration Period to Customized Push Upgrades
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_packaging_customized_push_upgrades_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_packaging_customized_push_upgrades_expiration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0edec80e9a9985af92965f807a1489cf6da45633ff57445e879cedcf46ef274
description: You can now configure customized push upgrades to expire after a certain number of days. With customized push upgrades, partners grant select customers the ability to block push upgrades. Customized push upgrades are especially useful for highly regulated environments where strict compliance and validation protocols require control of upgrade timing and version oversight.
products:
  - Cross Cloud
release: "262"
---
# Apply an Expiration Period to Customized Push Upgrades

You can now configure customized push upgrades to expire after a certain number of days. With customized push upgrades, partners grant select customers the ability to block push upgrades. Customized push upgrades are especially useful for highly regulated environments where strict compliance and validation protocols require control of upgrade timing and version oversight.

**Where:** This change applies to second- and first-generation managed packages.

**How:** As the Salesforce Partner, log in to either your 1GP packaging org or your Dev Hub org (for managed 2GP packages) using the system administrator account. In the Developer Console, create a PushUpgradeCustomizationRepository record and enter the number of days that customized push upgrades are available to the subscriber. This example sets customized push upgrades to expire after 90 days.

```
String pucId1 = PushUpgradeCustomizationRepository.create('packageID', 'subscriberOrgID', true, 90);
System.debug('pucId1 =' + pucId1);
```

#### See Also

- [_Second-Generation Managed Packaging Developer Guide_: Enable a Package Subscriber to Restrict Push Upgrades](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/push_upgrade_customized.htm)
- [_Second-Generation Managed Packaging Developer Guide_: Push a Package Upgrade for Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/push_upgrade_intro_2GP.htm)
- [_First-Generation Managed Packaging Developer Guide_: Enable a Package Subscriber to Restrict Push Upgrades](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/push_upgrade_customized.htm)
- [_First-Generation Managed Packaging Developer Guide_: Push Package Upgrades to Subscribers](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/push_upgrade_intro.htm)