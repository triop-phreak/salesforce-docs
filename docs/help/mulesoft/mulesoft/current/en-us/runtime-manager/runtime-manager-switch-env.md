---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b6b32f4005d5e77695daec5dc66f6b86e37104d6902bc359da10506632a3ed4f
title: Use Different Environments in Runtime Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/runtime-manager-switch-env.md
canonical_url: https://docs.mulesoft.com/runtime-manager/runtime-manager-switch-env
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90e1cf7250fb29724f3286c21764b825aa958cd0e6349a30e96f4d68e5e61d50
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Use Different Environments in Runtime Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

Anypoint Platform enables you to create and use different environments, such as production, QA, or
Dev, to manage your deployments. Regardless of the deployment option you use, you deploy an
application into a specific environment.

Servers and applications are always associated with a particular environment and are visible only
from within the environment where they are created. Each environment requires a different set of
[permissions](https://docs.mulesoft.com/access-management/managing-permissions), enabling you to divide roles clearly
between the different teams of your organization.

After an application is tested in a sandbox environment and is ready for production, you can promote
it directly to a production environment, without uploading the application again.

## Switch Environments Using Runtime Manager

If you have multiple environments in your organization, you can switch between them. From any
application in Anypoint Platform, you can switch to a different environment.

![managing deployed applications 0e10f](/mulesoft/current/en-us/runtime-manager/_images/managing-deployed-applications-0e10f.png)

1.  Click the current environment in the top left corner of Runtime Manager.

2.  Select the environment to which you want to switch.

3.  Click **Switch**.

## See Also

- [Environments](https://docs.mulesoft.com/access-management/environments)

- [Deploy to Your Servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)

- [Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers)

- [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications)
