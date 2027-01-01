---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 992a85a91a2347e7289400d6869527338eba2ff3be51234df947bba0a22073ab
title: Delete DevOps Center Authentication Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_uninstall_auth_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_auth_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635ea99008675e21748bc188264535e17060ca99b545fbc2476f5f7e702eeeca
description: Delete the auth providers only if you don’t plan to reinstall DevOps Center. After you’re done with your evaluation, you can delete the DevOps Center auth providers as the last step to remove all installation artifacts from your org. But proceed with caution. You can’t manually recreate them if you change your mind.
products:
  - Salesforce Platform
release: "264"
---
# Delete DevOps Center Authentication Providers

Delete the auth providers only if you don’t plan to reinstall DevOps Center. After you’re done with your evaluation, you can delete the DevOps Center auth providers as the last step to remove all installation artifacts from your org. But proceed with caution. You can’t manually recreate them if you change your mind.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important If you plan to reinstall DevOps Center, don't delete the DevOps Center auth providers and skip this task. We created the auth providers when you enabled the DevOps Center preference in Setup. However, if you delete the auth providers, you can recreate them by re-enabling the DevOps Center preference. If it's still enabled, just disable then re-enable it.

1. From Setup, find and select **Auth. Providers**.
2. Delete the DevOps center authentication providers.
    - DevOps Center Bitbucket
    - DevOps Center GitHub
    - DevOps Center Prod
    - DevOps Center Test

#### See Also

- [Enable and Install DevOps Center in the Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install.htm&release=264.0.0&type=5 "Enable DevOps Center to provide the permissions needed to install the DevOps Center package in the org. You can install DevOps Center in the org that is the final release org in your pipeline, or in another org that is unrelated to the orgs in the pipeline.")
- [Disable DevOps Center Preference](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_disable_pref.htm&release=264.0.0&type=5 "When DevOps Center was installed, a Salesforce admin first enabled DevOps Center. To ensure that DevOps Center can’t be installed or used, you can disable the DevOps Center preference.")