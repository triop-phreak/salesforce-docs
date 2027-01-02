---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d5e753fd22992c5410a6afd9036f4e6e6e504bc65d62392a7e4e08f7d15cf4df
title: RPA Manager Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-manager/rpa-manager-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-manager/rpa-manager-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fc482668b36643fba0748da1c019c3f9191f96a8cedc4258679110e2a50c83f3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Manager Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Manager is the cloud-based control plane for your automation projects.

## May 20, 2025

### What’s New

- You can no longer publish an invocable run configuration directly to Salesforce. Use
  [Anypoint Exchange](https://help.salesforce.com/s/articleView?id=platform.flow_build_use_flows_with_mulesoft_rpa.htm&type=5)
  or [API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm&type=5)
  instead.

  Invocable run configurations already published to Salesforce remain active. The **Published to
  Salesforce** badges are removed from all published invocable run configurations.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now re-assign bots of deployed invocable run configurations.</p></div></div></td><td><div><div><p>W-17807695</p></div></div></td></tr><tr><td><div><div><p>Process executions no longer return an error when they exceed the number of assigned sessions.</p></div></div></td><td><div><div><p>W-18380196</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## November 13, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Interval scheduling no longer shows incorrect times for the time zones of the logged-in user.</p></div></div></td><td><div><div><p>W-16739470</p></div></div></td></tr><tr><td><div><div><p>Activity parameters within a run configuration are no longer blocked from editing.</p></div></div></td><td><div><div><p>W-16821955</p></div></div></td></tr><tr><td><div><div><p>The list of run configurations in the production phase no longer sorts incorrectly when clicking the <em>Type</em> column.</p></div></div></td><td><div><div><p>W-16887965</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## August 21, 2024

### What’s New

- The new **Process Publish Restriction for Production Phase** permission prevents a user from
  moving a process from Testing to Production.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Categories</strong> page in Process Management no longer shows a duplicate alert.</p></div></div></td><td><div><div><p>W-14436611</p></div></div></td></tr><tr><td><div><div><p>The <strong>Finance Analysis</strong> view no longer shows an incorrect <strong>Process Manager</strong> assignment.</p></div></div></td><td><div><div><p>W-14851495</p></div></div></td></tr><tr><td><div><div><p><strong>Create Evaluation</strong> now shows an input character counter for the <strong>Name</strong> field.</p></div></div></td><td><div><div><p>W-15301328</p></div></div></td></tr><tr><td><div><div><p>RPA Manager no longer deletes assigned applications during a phase change from <strong>Build</strong> to <strong>Test</strong> or from <strong>Test</strong> to <strong>Production</strong>.</p></div></div></td><td><div><div><p>W-16380363</p></div></div></td></tr><tr><td><div><div><p>You can now update multiple RPA Bots in parallel.</p></div></div></td><td><div><div><p>W-16382151</p></div></div></td></tr><tr><td><div><div><p>You can no longer create a <strong>Category</strong> with an empty name.</p></div></div></td><td><div><div><p>W-16393605</p></div></div></td></tr><tr><td><div><div><p>RPA Bots can no longer receive the same task for executing the same run configuration.</p></div></div></td><td><div><div><p>W-16436289</p></div></div></td></tr><tr><td><div><div><p>Editing a deactivated <strong>Alert Rule</strong> no longer reactivates it.</p></div></div></td><td><div><div><p>W-16528085</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## August 19, 2024

### What’s New

- You can now configure additional types of process executions: interval trigger, cron trigger, and
  on-demand executions.

  These are supported by bots running version 1.7.0 or later.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## July 19, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager now properly saves changes made to the schedule of a process trigger execution for a run configuration in the production phase.</p></div></div></td><td><div><div><p>W-16169918</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## July 5, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager now properly saves the changes when you assign multiple sessions to an invocable run configuration.</p></div></div></td><td><div><div><p>W-16169918</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## June 28, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now configure and save the execution timetable settings.</p></div></div></td><td><div><div><p>W-16110013</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user isn’t available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions isn’t available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## June 26, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Updating the WebDriver while testing the Chrome Web Session or Edge Web Session action steps in RPA Builder no longer fails.</p></div></div></td><td><div><div><p>W-16080683</p></div></div></td></tr><tr><td><div><div><p>Activity Parameter values in JSON format no longer change when passed from one Activity to another.</p></div></div></td><td><div><div><p>W-15881024</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## June 20, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Opening modals no longer fails.</p></div></div></td><td><div><div><p>W-16043771</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## June 13, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Usage Summary view no longer shows iconsistent data.</p></div></div></td><td><div><div><p>W-15286541</p></div></div></td></tr><tr><td><div><div><p>The Session Queues view no longer shows <strong>Max Sessions</strong> = 0 for a new bot running in Desktop Session mode.</p></div></div></td><td><div><div><p>W-15448320</p></div></div></td></tr><tr><td><div><div><p>Global variables no longer appear in the Unassigned Assets list after creation.</p></div></div></td><td><div><div><p>W-15450123</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## April 29, 2024

### What’s New

- RPA Manager now supports the new Intelligent Document Processing (IDP) action steps.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## April 24, 2024

### What’s New

- You can now publish invocable run configurations to Salesforce and use them as invocable actions
  in Flow.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## April 22, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Process names with Japanese characters no longer get split on a process tile.</p></div></div></td><td><div><div><p>W-14835485</p></div></div></td></tr><tr><td><div><div><p>The content of table cells no longer gets truncated when there’s more space available.</p></div></div></td><td><div><div><p>W-15242583</p></div></div></td></tr><tr><td><div><div><p>The text of downloadable applications on the RPA Manager homepage no longer extends outside the buttons.</p></div></div></td><td><div><div><p>W-15312305</p></div></div></td></tr><tr><td><div><div><p>The field <strong>To (email)</strong> in an Alert Target is now enforced as a mandatory field.</p></div></div></td><td><div><div><p>W-11716347</p></div></div></td></tr><tr><td><div><div><p>The email address in an Alert Target is now verified.</p></div></div></td><td><div><div><p>W-11720892</p></div></div></td></tr><tr><td><div><div><p>Modifying an inactive Alert Rule no longer activates it.</p></div></div></td><td><div><div><p>W-15424278</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## April 09, 2024

### What’s New

- The taskbar elements of a run configuration’s **Execution** are now enabled by default.

- The **Contact Support** link now redirects to the Salesforce help page.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Cost entries</strong> dialog of the <em>Finance Analysis</em> now shows the correct <strong>Investment</strong> string.</p></div></div></td><td><div><div><p>W-13863725</p></div></div></td></tr><tr><td><div><div><p>The start and end date of a <em>Dashboard’s</em> <strong>Analysis Interval</strong> is now set correctly.</p></div></div></td><td><div><div><p>W-14673236</p></div></div></td></tr><tr><td><div><div><p>The number of total entries shown at the end of the <strong>Analysis Packages</strong> widget now reflects the correct number.</p></div></div></td><td><div><div><p>W-14809568</p></div></div></td></tr><tr><td><div><div><p>A deleted alert rule no longer shows after deactivating it and activating another alert rule.</p></div></div></td><td><div><div><p>W-14845072</p></div></div></td></tr><tr><td><div><div><p>The <strong>Description</strong> field in the <em>Bot Workflow Library</em> no longer resizes incorrectly while editing it.</p></div></div></td><td><div><div><p>W-14866579</p></div></div></td></tr><tr><td><div><div><p>The <strong>Execution Timetable</strong> now shows tooltips while hovering the schedules.</p></div></div></td><td><div><div><p>W-14911375</p></div></div></td></tr><tr><td><div><div><p>A user is no longer able to reset the password of another inactive user in a non-migrated (legacy) organization.</p></div></div></td><td><div><div><p>W-15091753</p></div></div></td></tr><tr><td><div><div><p>The process monitor icon now shows in the <strong>Bot State and Operation</strong> view.</p></div></div></td><td><div><div><p>W-15106942</p></div></div></td></tr><tr><td><div><div><p>The tooltip of <strong>Process Board</strong> tasks now disappears when the mouse leaves the focus.</p></div></div></td><td><div><div><p>W-15233192</p></div></div></td></tr><tr><td><div><div><p>Deployed run configurations no longer show as available in the list of the <strong>Deploy process</strong> action.</p></div></div></td><td><div><div><p>W-15243974</p></div></div></td></tr><tr><td><div><div><p>You can now configure the option to send an email for user tasks when editing a scheduled run configuration.</p></div></div></td><td><div><div><p>W-15292890</p></div></div></td></tr><tr><td><div><div><p>Updating a reference to a <strong>Credential</strong> in a run configuration now shows the correct error if the user does not have ownership of the credential.</p></div></div></td><td><div><div><p>W-15303044</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## March 25, 2024

### What’s New

- RPA Manager now doesn’t pause a run configuration when a process execution fails because an RPA
  Bot can’t establish a secure session.

- You can now create new projects from the following views:

  - **RPA Home**

  - **My RPA** > **My Backlog**

  - **My RPA** > **My Processes**

  - **Process Evaluation** > **Process Evaluation**

  - **Process Automation** > **Process Management**

  - **Process Automation** > **Process Management** > **<Category>**

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## March 12, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Selecting a process in <strong>Process Matrix</strong> now filters the selected process.</p></div></div></td><td><div><div><p>W-14657931</p></div></div></td></tr><tr><td><div><div><p>You can now remove all team assignments of a <strong>Credential</strong>.</p></div></div></td><td><div><div><p>W-14693509</p></div></div></td></tr><tr><td><div><div><p>Email notifications no longer contain a malformed URL.</p></div></div></td><td><div><div><p>W-14693359</p></div></div></td></tr><tr><td><div><div><p>Copying a process does no longer duplicate activity parameters.</p></div></div></td><td><div><div><p>W-14999548</p></div></div></td></tr><tr><td><div><div><p>The user workspace now saves changes properly.</p></div></div></td><td><div><div><p>W-15147413</p></div></div></td></tr><tr><td><div><div><p>The list of tags in the <strong>Bot Workflow Library Tags</strong> view now shows properly.</p></div></div></td><td><div><div><p>W-15156528</p></div></div></td></tr><tr><td><div><div><p>Saving public dashboards as private ones no longer fails.</p></div></div></td><td><div><div><p>W-15212411</p></div></div></td></tr><tr><td><div><div><p>Claiming or rejecting processes on the second page of the team backlog no longer fails.</p></div></div></td><td><div><div><p>W-15130497</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## February 28, 2024

### What’s New

- RPA Manager now supports automatic RPA Bot updates for bots running version 1.5.0 or later.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr><tr><td><div><div><p>An RPA Bot shows an error in <strong>Tasks</strong> when a user tries to update the bot while the bot is already executing an update task.</p></div></div></td><td><div><div><p>Ignore the error message, the first task updates the bot successfully regardless of the message.</p></div></div></td><td><div><div><p>W-15129879</p></div></div></td></tr></tbody></table>

## February 15, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Qualifiers</strong> and <strong>Benefits</strong> columns within the <strong>Process Evaluation</strong> module no longer show incorrect values.</p></div></div></td><td><div><div><p>W-14657848</p></div></div></td></tr><tr><td><div><div><p>The <strong>Process Streaming</strong> module no longer shows a <em>Gateway Timeout</em> error.</p></div></div></td><td><div><div><p>W-14826933</p></div></div></td></tr><tr><td><div><div><p>You can now edit a process when the process owner is not specified.</p></div></div></td><td><div><div><p>W-14899326</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## January 31, 2024

### What’s New

- RPA Manager now supports automatic RPA Bot updates for bots running version 1.5.0 or later.

  When a new version of RPA Bot is available, RPA Manager shows the **Update** button in the
  **Bots** view of the **Bot Management** module, which enables you to update installed RPA Bots to
  the latest version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now edit and delete run configurations that show on the second and all following pages.</p></div></div></td><td><div><div><p>W-14820123</p></div></div></td></tr><tr><td><div><div><p>You can now open the <em>Test</em> tab in <strong>Deployment Map</strong> even if the project manager of one of the processes has been deleted.</p></div></div></td><td><div><div><p>W-14808512</p></div></div></td></tr><tr><td><div><div><p><strong>Finance Analysis</strong> no longer shows an error if the process owner of one of the processes has been deleted.</p></div></div></td><td><div><div><p>W-14820620</p></div></div></td></tr><tr><td><div><div><p><strong>Bot Workflow Library</strong> is now available in Japanese.</p></div></div></td><td><div><div><p>W-14836772</p></div></div></td></tr><tr><td><div><div><p>The tooltips and descriptions on the details panel of the <strong>Bot Workflow Library</strong> now show properly.</p></div></div></td><td><div><div><p>W-14852032</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## January 15, 2024

### What’s New

- You can now reassign assets from one user to another.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Republishing a process to Anypoint Exchange now updates the asset’s description.</p></div></div></td><td><div><div><p>W-11865540</p></div></div></td></tr><tr><td><div><div><p>Deleting a test plan in a process' test phase no longer revokes all other test plans.</p></div></div></td><td><div><div><p>W-14665127</p></div></div></td></tr><tr><td><div><div><p>You can now remove a user from a process' test plan in the test phase.</p></div></div></td><td><div><div><p>W-14666270</p></div></div></td></tr><tr><td><div><div><p>The <strong>Bots</strong> tab in a scheduled or invocable run configuration now shows tooltips while you hover over the indicator that precedes the RPA Bot’s name.</p></div></div></td><td><div><div><p>W-14686687</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## December 12, 2023

### What’s New

- RPA Manager now implements Anypoint Audit Logging, which enables you to see a queryable history of
  actions performed with RPA objects.

- The **Usage Summary** is now grouped by process category.

- The **Usage Summary** now shows the Cumulated Bot Run Time and Average Bot Run Time additionally
  in _hh:mm:ss_ format.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Upcoming Process Changes</strong> view no longer shows an error when selecting the table header <strong>Last edited</strong>.</p></div></div></td><td><div><div><p>W-14293208</p></div></div></td></tr><tr><td><div><div><p><strong>Process Run Results</strong> no longer show <strong>Endtime</strong> and <strong>Duration</strong> if the respective process is in status <em>running</em>.</p></div></div></td><td><div><div><p>W-14311008</p></div></div></td></tr><tr><td><div><div><p>You can now download RPA Bot logs in the <strong>Bot Management</strong> when the RPA Bot is in status <em>out of service time</em>.</p></div></div></td><td><div><div><p>W-14378109</p></div></div></td></tr><tr><td><div><div><p>You can now use the same name for global variables and credentials in different organizations. Names are unique within the same organization.</p></div></div></td><td><div><div><p>W-14378876</p></div></div></td></tr><tr><td><div><div><p>The close button of the videos player in the home page no longer dissappears after resizing the browser’s window.</p></div></div></td><td><div><div><p>W-14387182</p></div></div></td></tr><tr><td><div><div><p>You can now create a global variable of type integer with a negative value.</p></div></div></td><td><div><div><p>W-13460628</p></div></div></td></tr><tr><td><div><div><p>The dashboard widget <strong>Business Process Performance</strong> now aggregates successful and failed process executions.</p></div></div></td><td><div><div><p>W-14438065</p></div></div></td></tr><tr><td><div><div><p>The <strong>Upcoming Process Changes</strong> view no longer shows copied processes that have not been uploaded from RPA Builder at least once.</p></div></div></td><td><div><div><p>W-14292949</p></div></div></td></tr><tr><td><div><div><p>You can now modify users assigned to user tasks in a run configuration.</p></div></div></td><td><div><div><p>W-14588383</p></div></div></td></tr><tr><td><div><div><p>You can now modify the name of RPA Bot API keys.</p></div></div></td><td><div><div><p>W-14614289</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## November 3, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Global variables and credentials in the credentials pool no longer have a limitation.</p></div></div></td><td><div><div><p>W-14321062</p></div></div></td></tr><tr><td><div><div><p>Processes no longer stop executing on RPA Bots.</p></div></div></td><td><div><div><p>W-14329929</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## October 19, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Making a copy of a copied process no longer causes an error.</p></div></div></td><td><div><div><p>W-14194459</p></div></div></td></tr><tr><td><div><div><p>The <strong>Bot Workflow Library</strong> menu inside the <strong>Process Automation</strong> module no longer stops showing in the UI.</p></div></div></td><td><div><div><p>W-14313721</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## October 12, 2023

### What’s New

- The **Cumulated Used Credits** column is now removed from the usage summary.

- Global variable of type Alphanumeric is no longer limited to 200 characters.

- You can now set time-limited debug logging for RPA Bots.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Description</strong> column of the evaluation criterion no longer disappears randomly.</p></div></div></td><td><div><div><p>W-14037661</p></div></div></td></tr><tr><td><div><div><p>Getting the status of an execution through the RPA API no longer throws an error when the <code>executionId</code> contains special characters.</p></div></div></td><td><div><div><p>W-14059317</p></div></div></td></tr><tr><td><div><div><p>The Japanese translation is now available for the deployment map.</p></div></div></td><td><div><div><p>W-14168737</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## October 5, 2023

Changes made in this release were reverted.

## September 25, 2023

### What’s New

- You can now open the Activity library in RPA Manager.

- Process run results now show the execution ID of invocable and scheduled processes.

- Error dialogs now include a request ID to improve troubleshooting.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now link Global variables in test plans in the test phase.</p></div></div></td><td><div><div><p>W-13980494</p></div></div></td></tr><tr><td><div><div><p>Activity parameters now show properly in claimed User tasks when the User task is the first activity of a process.</p></div></div></td><td><div><div><p>W-13999038</p></div></div></td></tr><tr><td><div><div><p>Activity parameters in a test plan in the test phase no longer show an incorrect value.</p></div></div></td><td><div><div><p>W-14008168</p></div></div></td></tr><tr><td><div><div><p>Starting an automation from a process evaluation in the menu <em>My Backlog</em> no longer shows an error.</p></div></div></td><td><div><div><p>W-14013519</p></div></div></td></tr><tr><td><div><div><p>Deleted users and teams in Anypoint Access Management no longer show in RPA Manager.</p></div></div></td><td><div><div><p>W-13989445</p></div></div></td></tr><tr><td><div><div><p>Process run statistics in Bot Management now show data only for the logged in user.</p></div></div></td><td><div><div><p>W-14026825</p></div></div></td></tr><tr><td><div><div><p>Rejected process evaluations now show the correct state.</p></div></div></td><td><div><div><p>W-14048993</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## August 23, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a run configuration for a process in the test phase when the process is executing now shows a detailed warning.</p></div></div></td><td><div><div><p>W-13644464</p></div></div></td></tr><tr><td><div><div><p>Saving the configuration of an RPA Bot is now possible only after all data finishes loading.</p></div></div></td><td><div><div><p>W-13896999</p></div></div></td></tr><tr><td><div><div><p>The <strong>Benefits</strong> column in <strong>My Backlog</strong> now shows a correct column header.</p></div></div></td><td><div><div><p>W-13932862</p></div></div></td></tr><tr><td><div><div><p>The <strong>Session Queues</strong> of an RPA Bot now shows all priority queues.</p></div></div></td><td><div><div><p>W-12488822</p></div></div></td></tr><tr><td><div><div><p>Starting an automation from <strong>My Backlog</strong> no longer leads to an error.</p></div></div></td><td><div><div><p>W-13933409</p></div></div></td></tr><tr><td><div><div><p>Team list views now supports showing more than 100 teams.</p></div></div></td><td><div><div><p>W-13916936</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## August 4, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Invocable processes no longer fail to execute when the <strong>Run in Secure Session &gt; as this user</strong> configuration in the <strong>Execution</strong> tab links to a credential in the credential pool.</p></div></div></td><td><div><div><p>W-13871254</p></div></div></td></tr><tr><td><div><div><p>Long process names no longer span outside the window when you click on <strong>more</strong> in a process card to see the complete description of the process.</p></div></div></td><td><div><div><p>W-13843102</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## July 26, 2023

### What’s New

- RPA Manager is now integrated with Anypoint Platform.

  See [Anypoint Platform Integration Overview](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview) for
  details about the new features and benefits for the new RPA customers and how the existing RPA
  customers can request migrating their organization to Anypoint Platform.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr><tr><td><div><div><p>A new Anypoint Platform user is not available in dropdown lists.</p></div></div></td><td><div><div><p>The new Anypoint Platform user must log in at least once to RPA Manager to appear in the lists of available users.</p></div></div></td><td><div><div><p>W-13833054</p></div></div></td></tr><tr><td><div><div><p>A user with recently added RPA Project Manager permissions is not available in the dropdown menu for project manager assignments.</p></div></div></td><td><div><div><p>The user with the RPA Project Manager permissions must log out from RPA Manager and then log in again to appear in the list of available project managers.</p></div></div></td><td><div><div><p>W-13833036</p></div></div></td></tr></tbody></table>

## July 25, 2023

### What’s New

- The Deployment Map now includes two different tabs to filter processes that are in the Production
  or Testing phases.

- The Deployment Map now includes improved tooltip texts and color schema for better readability.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Send email notification to all related users when the task is ready for processing</strong> checkbox no longer shows enabled when a process does not have user tasks.</p></div></div></td><td><div><div><p>W-13664033</p></div></div></td></tr><tr><td><div><div><p>The validation process before starting a test or deploying a run configuration now shows Error or Warning messages. RPA Manager now blocks a test or deployment when an error occurs during validation.</p></div></div></td><td><div><div><p>W-13656062</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## July 18, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Notification emails no longer show an incorrect username when a process changes phase.</p></div></div></td><td><div><div><p>W-13111442</p></div></div></td></tr><tr><td><div><div><p>Changing the session count within a scheduled run configuration now reflects properly on the RPA Bot.</p></div></div></td><td><div><div><p>W-13673157</p></div></div></td></tr><tr><td><div><div><p>The <strong>Process Execution Plans</strong> page no longer shows an error when loading.</p></div></div></td><td><div><div><p>W-13697922</p></div></div></td></tr><tr><td><div><div><p>Creating a process evaluation without specifying a category no longer throws an error.</p></div></div></td><td><div><div><p>W-13717288</p></div></div></td></tr><tr><td><div><div><p>You can now specify or modify Activity Parameter in run configurations that are in test or production phase.</p></div></div></td><td><div><div><p>W-13721840</p></div></div></td></tr><tr><td><div><div><p>RPA Manager no longer shows a <em>Malformed URI</em> error if the URL is valid.</p></div></div></td><td><div><div><p>W-13753194</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## July 5, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Creating and modifying credentials in the Credential Pool now works correctly.</p></div></div></td><td><div><div><p>W-13704977</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## June 22, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now select users in the <strong>Execution</strong> section of an invocable run configuration.</p></div></div></td><td><div><div><p>W-13490993</p></div></div></td></tr><tr><td><div><div><p>The category of a process evaluation now shows properly after renaming it.</p></div></div></td><td><div><div><p>W-13517620</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## June 12, 2023

### What’s New

- Process run results now show the messages of all activities that include **Write bot message**
  action steps.

- User and bot API keys are no longer visible after their creation to improve security. API keys are
  available for copy only during creation.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The descriptions of privileges now show correctly.</p></div></div></td><td><div><div><p>W-13477475</p></div></div></td></tr><tr><td><div><div><p>Users no longer receive an error when they try to delete a credential in the Credential Pool if they are referenced to that credential via a user group only.</p></div></div></td><td><div><div><p>W-13505515</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## May 23, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The time zone Sao Tome Standard Time is now supported.</p></div></div></td><td><div><div><p>W-12658271</p></div></div></td></tr><tr><td><div><div><p>The time zone Samoa now displays correctly.</p></div></div></td><td><div><div><p>W-12173355</p></div></div></td></tr><tr><td><div><div><p>The link to Anypoint Platform in the top navigation bar now redirects correctly.</p></div></div></td><td><div><div><p>W-13220858</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## May 15, 2023

### What’s New

- RPA Manager now shows a top navigation bar.

- Improved the **Execution** tab for Run Configuration:

  - The **Run in existing desktop session as logged in user** option is now **Run in existing
    Console or RDP session if specified user is signed in**.

  - Selecting **Run in existing Console or RDP session if specified user is signed in** now requires
    you to specify a user.

  - These settings work in RPA Bots running version 1.2.0 or later. Earlier versions of RPA Bot
    ignore these settings.

- The **MuleSoft RPA Builder assignment** option from **User Management** is now the new privilege
  **Builder Usage**.

- The **Project Manager** flag of a user is now replaced by the new privilege **Project
  Management**.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Removing a user group from an unprocessed user Task no longer lead to an error.</p></div></div></td><td><div><div><p>W-13062881</p></div></div></td></tr><tr><td><div><div><p>Users can no longer download a process in RPA Builder after the <strong>Builder Usage</strong> permission is revoked.</p></div></div></td><td><div><div><p>W-13071216</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## April 20, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Bots no longer remain blocked after failing to create a Secure Session because RPA Manager now pauses a failing run configuration after five consecutive errors.</p></div></div></td><td><div><div><p>W-12718095</p></div></div></td></tr><tr><td><div><div><p>The list of users to assign to unprocessed user tasks no longer shows empty.</p></div></div></td><td><div><div><p>W-13027522</p></div></div></td></tr><tr><td><div><div><p>The run results for a process in Production and the process run statistics for an RPA Bot no longer show different results.</p></div></div></td><td><div><div><p>W-12974321</p></div></div></td></tr><tr><td><div><div><p>Paused run configurations are no longer shown in the list of run configurations that you can pause.</p></div></div></td><td><div><div><p>W-12774698</p></div></div></td></tr><tr><td><div><div><p>Process streaming is no longer unresponsive.</p></div></div></td><td><div><div><p>W-13011702</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## April 5, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Bot tasks no longer show internal identifiers instead of text.</p></div></div></td><td><div><div><p>W-12767736</p></div></div></td></tr><tr><td><div><div><p>The content of the Process Streaming view now shows correctly if you quickly switch between views.</p></div></div></td><td><div><div><p>W-12723795</p></div></div></td></tr><tr><td><div><div><p>A dialog showing a "Gateway Timeout" error no longer appears when staying on a page for several minutes.</p></div></div></td><td><div><div><p>W-12535589</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## March 17, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Using alphanumeric global variables containing <code>#}</code> in their value no longer causes an endless loading screen for table views.</p></div></div></td><td><div><div><p>W-12636515</p></div></div></td></tr><tr><td><div><div><p>The values of global variables used in a run configuration now show correctly.</p></div></div></td><td><div><div><p>W-12664566</p></div></div></td></tr><tr><td><div><div><p>Publishing a process containing an empty BPMN to the test phase no longer causes an internal server error.</p></div></div></td><td><div><div><p>W-12607151</p></div></div></td></tr><tr><td><div><div><p>Starting an invocable process by calling the <code>PUT</code> endpoint no longer returns a <code>404 - Not found</code> error.</p></div></div></td><td><div><div><p>W-12701176</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## March 13, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager now automatically restarts process executions carried out by an RPA Bot when the bot restarts due to a failure, such as a crash or a system reboot.</p></div></div></td><td><div><div><p>W-12361095</p></div></div></td></tr><tr><td><div><div><p>The content of the table in <strong>Activity Parameter</strong> from the <strong>Create run configuration</strong> menu is now properly aligned.</p></div></div></td><td><div><div><p>W-12234671</p></div></div></td></tr><tr><td><div><div><p>The content of the table in <strong>Evaluation Criteria</strong> now loads without errors.</p></div></div></td><td><div><div><p>W-12544373</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process while you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## February 24, 2023

### What’s New

- You can now assign credentials in the Credential Pool to users and user groups.

  RPA Manager automatically affiliates credentials that were created prior to this release with all
  users. You can edit credentials to change affiliated users.

- The new **Copy to Clipboard** button in user tasks enables you to copy activity parameter values
  to the clipboard.

- The color scheme of process boards now aligns with Salesforce style.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can no longer remove a process assigned to a user if that user is either the project owner or the project manager.</p></div></div></td><td><div><div><p>W-12193883</p></div></div></td></tr><tr><td><div><div><p>Users can no longer create multiple evaluation criteria with the same name.</p></div></div></td><td><div><div><p>W-12024864</p></div></div></td></tr><tr><td><div><div><p>Long activity parameter names are now truncated to enhance their visibility.</p></div></div></td><td><div><div><p>W-12244827</p></div></div></td></tr><tr><td><div><div><p>Users no longer see incorrect privileges assigned when logging in to RPA Manager after a different user logs out.</p></div></div></td><td><div><div><p>W-12421163</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process after you copy it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## February 01, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Deleting a test run configuration no longer causes a database error.</p></div></div></td><td><div><div><p>W-12463062</p></div></div></td></tr><tr><td><div><div><p>Deleting a production run configuration no longer causes a database error.</p></div></div></td><td><div><div><p>W-12463050</p></div></div></td></tr><tr><td><div><div><p>Uploading a workflow from RPA Builder no longer causes a database error.</p></div></div></td><td><div><div><p>W-12463075</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process after you make a copy of it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## January 26, 2023

### What’s New

- The password reset email now shows information about appending the 2FA token for users that have
  2FA enabled.

- The initial mail sent to the first administrator user of an organization now contains more
  information about their role and responsibilities.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Process Streaming now properly shows the process execution.</p></div></div></td><td><div><div><p>W-12421442</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Editing a process after you make a copy of it causes RPA Builder to fail to import the copied process.</p></div></div></td><td><div><div><p>Before making any changes to the original process, ensure that you import the copy in RPA Builder and then upload the copy to RPA Manager. After uploading the copy to RPA Manager, you can modify the original process and the copy without experiencing any issues.</p></div></div></td><td><div><div><p>W-12472442 / W-11954705</p></div></div></td></tr></tbody></table>

## January 18, 2023

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Two-Factor-Authentication (2FA) can now be deactivated for other users.</p></div></div></td><td><div><div><p>W-12367549</p></div></div></td></tr><tr><td><div><div><p>List views now load properly and show their containing entities.</p></div></div></td><td><div><div><p>W-12288330</p></div></div></td></tr></tbody></table>

## January 13, 2023

### What’s New

- Added a new Activity Parameter of type OAuth credentials.

- Now, RPA Manager explicitly declares time zones if they differ from the logged user’s time zone.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Published OpenAPI specifications to Anypoint Exchange no longer contain a wrong <strong>required</strong> specification.</p></div></div></td><td><div><div><p>W-12141693</p></div></div></td></tr><tr><td><div><div><p>Invocable run configurations are no longer configurable from the Deployment Map.</p></div></div></td><td><div><div><p>W-12148933</p></div></div></td></tr><tr><td><div><div><p>The team members of a process are now shown in the process' tile.</p></div></div></td><td><div><div><p>W-12186972</p></div></div></td></tr><tr><td><div><div><p>The user’s configurations are now properly saved in their workspace.</p></div></div></td><td><div><div><p>W-12194534</p></div></div></td></tr></tbody></table>

## December 16, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager no longer includes the <em>userName</em> and <em>password</em> fields for the <em>AWS Credentials</em> type in the OpenAPI Specification (OAS) when you publish an invocable run configuration to Anypoint Exchange.</p></div></div></td><td><div><div><p>W-12141693</p></div></div></td></tr><tr><td><div><div><p>The RPA Manager UI now shows a note when a date and time are not in the same time zone as the logged-in user.</p></div></div></td><td><div><div><p>W-12028146</p></div></div></td></tr></tbody></table>

## December 8, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager no longer causes a delay in the execution of MuleSoft Composer flows when you run two asynchronous flows that execute RPA processes.</p></div></div></td><td><div><div><p>W-12173987 / W-12175608</p></div></div></td></tr></tbody></table>

## December 5, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager no longer causes a delay in the execution of MuleSoft Composer flows when you run two asynchronous flows that execute RPA processes.</p></div></div></td><td><div><div><p>W-12150402 / W-12133450</p></div></div></td></tr><tr><td><div><div><p>The <strong>Secure Session Assignment Information</strong> button now shows correctly in run configurations regardless of the execution settings.</p></div></div></td><td><div><div><p>W-12121199</p></div></div></td></tr><tr><td><div><div><p>The default custom interval for <strong>Process Run Statistics</strong> now starts at <em>the current time</em> and ends <em>1 hour earlier</em>.</p></div></div></td><td><div><div><p>W-12104577</p></div></div></td></tr></tbody></table>

## November 22, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager no longer causes a <em>Timeout</em> error in MuleSoft Composer when you use the <strong>Invoke RPA Process</strong> action to query large amounts of data.</p></div></div></td><td><div><div><p>W-12083939</p></div></div></td></tr></tbody></table>

## November 17, 2022

### What’s New

- Users are now able to reset their own password.

- The color scheme, typography, and buttons changed to better align with MuleSoft’s style.

- The **Home** menu item now shows a badge that informs users about new client releases.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Users can now login using ZScaler. RPA Manager no longer fails the login attempt when ZScaler submits more than one IP address in an HTTP header.</p></div></div></td><td><div><div><p>W-12040207</p></div></div></td></tr></tbody></table>

## October 13, 2022

### What’s New

- The loading time of RPA Manager web pages is improved.

- You no longer require the privilege **User Management Administration** to create an API key for
  yourself.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Manager no longer fails to upload a Workflow that has more than 10 revisions.</p></div></div></td><td><div><div><p>W-11808671</p></div></div></td></tr></tbody></table>

## September 29, 2022

### What’s New

- The **Download Applications** section on the landing page is now collapsible, which enables you to
  see the **Need More Help** section without scrolling.

- The videos from the **Learning Center** now show their duration.

- The usage summary now contains a month selector. Thus, the user no longer needs to specify a time
  range with start and end dates.

- The image of an application is now limited to a maximum size of 5 MB.

- A user’s profile image is now limited to a maximum size of 5 MB.

### Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>A user cannot upload more than 10 revisions of a workflow.</p></div></div></td><td><div><div><p>W-11808671</p></div></div></td></tr></tbody></table>

## August 1, 2022

### What’s New

MuleSoft announces the release of RPA Manager, the cloud-based control plane that enables you to:

- Manage user access and permissions.

- Evaluate the viability and financial benefits of implementing an automation.

- Design and document RPA processes.

- Test and deploy automations.

- Manage and monitor deployed automations.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

## See Also

- [Troubleshooting Bots](https://docs.mulesoft.com/rpa-manager/botmanagement-troubleshoot)

- [Known Issues](https://help.salesforce.com/s/issues)
