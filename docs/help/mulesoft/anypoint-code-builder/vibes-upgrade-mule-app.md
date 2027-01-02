---
product: Anypoint Code Builder
---

# Upgrading Mule Apps with MuleSoft Vibes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrading Mule apps with MuleSoft Vibes moves a Mule 4.3 or later application to a later Mule
runtime and from Java 8 or 11 to Java 17. MuleSoft Vibes reads runtime and connector versions from
the Anypoint CLI, then shows a plan with the connector table, POM changes, and known risks. You
approve the plan before MuleSoft Vibes edits the project. MuleSoft Vibes builds the application and
fixes build failures until the build succeeds.

The `upgrade-mule-app` skill runs this workflow. For the full skills catalog, see
[vibes-skills.adoc#mulesoft-skill-catalog](vibes-skills#mulesoft-skill-catalog).

## Before You Begin

Make sure you meet these prerequisites before upgrading your apps with MuleSoft Vibes:

- The application uses Mule 4.3 or later.

- You’re signed in to Anypoint Platform from Anypoint Code Builder. See
  [start-acb.adoc#login-ide](start-acb#login-ide).

- Anypoint CLI is available. When you use MuleSoft Vibes, Anypoint Code Builder installs or updates
  Anypoint CLI after you restart Visual Studio Code. See
  [vibes-skills.adoc#manage-default-skills](vibes-skills#manage-default-skills).

- Build the project with Maven. The upgrade finishes only after that build succeeds.

The skill requires `@salesforce/anypoint-cli-dx-mule-plugin` version 1.3.0 or later. That plugin
provisions the source and target JDKs during the upgrade. To update it, run:

`npm install -g @salesforce/anypoint-cli-dx-mule-plugin@latest`

Java upgrades in this skill move applications from Java 8 or Java 11 to Java 17.

## Upgrade the Application

1.  Open the Mule application in Anypoint Code Builder.

2.  In MuleSoft Vibes, ask to upgrade the app to a later Mule runtime. To upgrade Java as well,
    include Java 17 in the request. MuleSoft Vibes loads the `upgrade-mule-app` skill.

3.  MuleSoft Vibes checks the current versions and builds the project so it has a working baseline.

4.  MuleSoft Vibes queries the Anypoint CLI runtime catalog for the target Mule runtime. For each
    connector, MuleSoft Vibes uses the Anypoint CLI to select the highest connector version that
    supports that runtime. Connector versions come from the catalog.

5.  MuleSoft Vibes compares each connector API with the flows that use it, and checks Java code,
    DataWeave, and MUnit tests for changes that can fail on the new runtime.

6.  Read the plan. It lists the connector versions, the POM changes, and the known risks. MuleSoft
    Vibes edits the project after you approve the plan. See
    [vibes-review-changes.adoc#plan-the-change](vibes-review-changes#plan-the-change).

7.  After you approve, MuleSoft Vibes applies the changes with its upgrade scripts and checks that
    Maven resolves the new versions.

8.  MuleSoft Vibes builds the application. If the build fails, MuleSoft Vibes applies a fix for that
    failure and builds again until the build succeeds.

## Upgrade Projects That Use a Parent POM

If the project has a parent POM, MuleSoft Vibes asks whether to update that parent or to make a
local copy before it changes the POM. A parent POM change can affect other applications that inherit
from it.

## See Also

- [Using Skills with MuleSoft Vibes](vibes-skills)

- [Reviewing MuleSoft Vibes File Changes](vibes-review-changes)

- [Creating Integrations with MuleSoft Vibes](vibes-create-integrations)

- [Version Settings for Mule, Java, and Connectors](int-versions)
