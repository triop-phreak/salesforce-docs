---
product: Runtime Manager
---

# Use Different Environments in Runtime Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](../_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](../_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](../_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

Anypoint Platform enables you to create and use different environments, such as production, QA, or
Dev, to manage your deployments. Regardless of the deployment option you use, you deploy an
application into a specific environment.

Servers and applications are always associated with a particular environment and are visible only
from within the environment where they are created. Each environment requires a different set of
[permissions](../access-management/managing-permissions), enabling you to divide roles clearly
between the different teams of your organization.

After an application is tested in a sandbox environment and is ready for production, you can promote
it directly to a production environment, without uploading the application again.

## Switch Environments Using Runtime Manager

If you have multiple environments in your organization, you can switch between them. From any
application in Anypoint Platform, you can switch to a different environment.

![managing deployed applications 0e10f](_images/managing-deployed-applications-0e10f.png)

1.  Click the current environment in the top left corner of Runtime Manager.

2.  Select the environment to which you want to switch.

3.  Click **Switch**.

## See Also

- [Environments](../access-management/environments)

- [Deploy to Your Servers](deploying-to-your-own-servers)

- [Servers, Server Groups, and Clusters](managing-servers)

- [Manage Deployed Applications](managing-deployed-applications)
