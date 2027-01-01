---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4937ce6353eba6adbd8feabf7d2dfbf57fb98c31aa8ef9c100db981549c30771
title: Update Filter Logic for Vlocity Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_filter_logic_for_vlocity_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_filter_logic_for_vlocity_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a2b6b690fa5fd51b071a6f8d43496513bd29f00c964b5590ab3f1331615c075
description: For the managed package runtime, Vlocity Action filters and the Applicable Type setting determine which action appears for an instance of an object. You can use AND or OR conditions with the attributes in the Applicable Type setting. For example, Applicable Type=Policy__c, Filter=PolicyType__c='Auto' AND Status__c='Active', means this action appears only on the Action toolbar for the Policies with policy type ='Auto' and status is 'active'.
products:
  - Omnistudio
release: "264"
---
# Update Filter Logic for Vlocity Actions (Managed Package)

For the managed package runtime, Vlocity Action filters and the Applicable Type setting determine which action appears for an instance of an object. You can use `AND` or `OR` conditions with the attributes in the Applicable Type setting. For example, `Applicable Type=Policy__c, Filter=PolicyType__c='Auto' AND Status__c='Active'`, means this action appears only on the Action toolbar for the Policies with policy type ='Auto' and status is 'active'.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go the Vlocity Actions tab.
2. Click the down arrow for the Action to update, and click **Edit**.
3. In the **Filter** field, enter the new filter logic.
4. Click **Save**.