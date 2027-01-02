---
product: Anypoint Code Builder
---

# Sharing Resources with Mule Domain Projects

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A Mule domain project holds shared connectors and global configurations. Mule applications linked to
the domain use these resources.

For details about how Mule runtime uses domain projects, see
[Shared Resources](../mule-runtime/latest/shared-resources).

## Before You Begin

- [Set up and access Anypoint Code Builder](start-acb).

- Use Anypoint Extension Pack 1.30 or later.

- Use a Mule 4 runtime that supports domain projects.

- Open the domain project and its applications in the same workspace. See
  [Working with Workspaces](start-workspaces).

## Create a Domain Project

Create a domain project if several Mule applications use the same connectors and global
configurations.

1.  From **Create**, click **Create a Mule Domain Project**.

2.  Set the project name, project location, Mule runtime, and Java version.

    To add the project to a new or existing workspace, see
    [Create a Project in a Workspace](start-workspaces#create-project-workspace).

3.  Click **Create Project**.

Anypoint Code Builder creates `src/main/mule/mule-domain-config.xml`, `domain.properties`, and a POM
with `mule-domain` packaging. Shared settings are property placeholders in `mule-domain-config.xml`.
The values are stored in `domain.properties`. Open `mule-domain-config.xml` to open **Project
Properties** on **Global Elements**.

Shared resources include HTTP listeners, TLS contexts, database connection pools, and JMS
connections, along with the other global configurations Anypoint Code Builder supports in a domain.
Add the shared connectors and configurations on the domain project. See
[Managing Global Configuration Elements](int-global-config-elements).

## Link an Application in the Workspace

Associate a new Mule application with a domain project that is open in the same workspace.

1.  From **Create**, click **Develop an Integration**.

    For the other fields in this form, see [Creating Integrations](int-create-integrations).

2.  Select **Associate this Mule application with a domain project**.

3.  From **Domain Project**, select the domain project.

    **Mule Runtime** and **Java Version** show **Picked from domain project**.

4.  Click **Create Project**.

Anypoint Code Builder adds the application to the same multi-root workspace as the domain project.

Linking adds the domain dependency to the application’s POM, sets the domain reference in
`mule-artifact.json`, and points the application’s `config-ref` attributes at the domain’s shared
resources.

On the application canvas, select the shared configuration from the component’s **Configuration**
list. In **Global Elements**, click **New Configuration**. Configurations that come from the domain
are badged **Domain**.

From the application, click a shared resource to open that resource where it’s defined in the domain
project.

To link an application that is already open in the workspace, ask MuleSoft Vibes. For example,
_"Link this app to the domain project"_ or _"Use the shared HTTP listener from the domain"_. See
[Use MuleSoft Vibes with Domain Projects](#use-vibes).

To change or remove the association later, open **Project Properties**, select **Mule Runtime &
Java**, and select another domain or click **Remove Dependency**. When you remove the dependency,
Anypoint Code Builder brings the shared configurations back into the application. Remove the
dependency before you deploy the application to CloudHub or Runtime Fabric. Those targets don’t
support domain projects.

## Link a Domain Packaged as a JAR

Link an application to a domain project that is packaged as a JAR file.

1.  Open **Project Properties** for the application and select **Mule Runtime & Java**.

2.  Click **Add Domain Dependency**.

3.  In **Select Library Source**, select **Local File**.

4.  In **Domain JAR File**, select the domain JAR.

    Group ID, Artifact ID, and Version are filled from the POM in the JAR.

5.  Click **Apply**.

## Check References Across Projects

Anypoint Code Builder checks references between the domain project and its applications while you
edit. It flags a `config-ref` that doesn’t match a shared resource in the domain, a missing domain
dependency in the application’s POM, and a typo in a reference name.

## Extract Shared Configurations

Anypoint Code Builder can find configurations that selected applications share, create a domain
project that contains those configurations, and point each application to the domain. It then checks
that each application still compiles.

Ask MuleSoft Vibes to extract the shared configurations. See
[Use MuleSoft Vibes with Domain Projects](#use-vibes).

## Run a Linked Application

Right-click the application’s configuration XML file and select **Mule** > **Run Mule Application**.
You can also run this command:

```command
MuleSoft: Run Mule Application
```

## Run a Domain and Its Applications

To run or debug a domain project together with the applications that depend on it, include the
domain and those applications in one run configuration. Anypoint Code Builder builds and starts the
domain first, and then starts the applications, in a single local Mule runtime. See
[Running Multiple Mule Applications Concurrently](int-run-multiple-mule-apps).

If the run configuration includes an application and leaves out the domain that the application
depends on, Anypoint Code Builder reports that the application depends on a domain that isn’t
included.

Open MuleSoft Vibes and enter a prompt that names the domain project and the applications to start
with it. MuleSoft Vibes saves that set of projects in the workspace so you can start them together
again, and then starts them in one local Mule runtime, with the domain starting first. For example,
_"Debug the domain with customer-api and order-api"_. See
[Running Multiple Local Integration Projects with MuleSoft Vibes](vibes-run-multiple-integration-projects-locally).

## Export, Deploy, and Publish

Export the application or the domain project from **Mule** > **Export Mule Project**. To choose a
deployable or shareable JAR, and to include the project source in a deployable JAR, see
[Exporting Mule Projects](int-export-mule-project).

**Deploy Mule Project on CloudHub** and **Publish Mule Project to Exchange** are unavailable on a
domain project. Both commands remain available on a linked application. See
[Deploying Mule Apps to CloudHub and CloudHub 2.0](int-deploy-mule-apps) and
[Publish a Mule Project to Exchange](int-export-mule-project#publishable).

Domain projects apply to Hybrid Standalone deployments. CloudHub and Runtime Fabric don’t support
domain projects. Anypoint Code Builder doesn’t deploy a domain project to a remote or hybrid server.
Deploy the domain before the applications that depend on it through your existing Maven, CI/CD, or
Runtime Manager process. Anypoint Code Builder starts the domain before its applications only when
you run the projects on the local Mule runtime.

## Update a Shared Configuration

A connector added to a domain project in the same workspace becomes available in the linked
application. Its operations appear in **Add Component**.

## Use MuleSoft Vibes with Domain Projects

Every domain workflow is available in the Anypoint Code Builder and in MuleSoft Vibes. MuleSoft
Vibes uses the `manage-global-configurations` skill for this work. See
[Using Skills with MuleSoft Vibes](vibes-skills).

To set up MuleSoft Vibes, see [MuleSoft Vibes Overview](mulesoft-vibes).

You can ask MuleSoft Vibes to:

- _"Create a domain project that shares an HTTP listener on port 8081 and an Oracle connection
  pool."_

- _"Link this app to the domain project."_

- _"Use the shared HTTP listener from the domain."_

- _"Debug the domain with customer-api and order-api."_

## See Also

- [Creating Integrations](int-create-integrations)

- [Managing Global Configuration Elements](int-global-config-elements)

- [Version Settings for Mule, Java, and Connectors](int-versions)

- [Exporting Mule Projects](int-export-mule-project)

- [Running Multiple Mule Applications Concurrently](int-run-multiple-mule-apps)

- [Migrating Mule Projects from Anypoint Studio to Anypoint Code Builder](int-migrate-studio-to-acb)

- [Import an Anypoint Studio Workspace](start-workspaces#import-studio-workspace)

- [MuleSoft Vibes Overview](mulesoft-vibes)

- [Shared Resources](../mule-runtime/latest/shared-resources)
