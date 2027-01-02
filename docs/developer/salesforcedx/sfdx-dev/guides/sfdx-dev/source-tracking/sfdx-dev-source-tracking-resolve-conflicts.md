---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d2995078e91e40bfff4989d9af4da0951053cfc9fea7547bf49442833723267
title: Resolve Conflicts Between Your Local Project and Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/source-tracking/sfdx-dev-source-tracking-resolve-conflicts.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-tracking-resolve-conflicts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9200b14a29abeba96bde77dfb76108d611b6a3442dd968c1de03bb738f246701
products:
  - Salesforce Platform
---

# Resolve Conflicts Between Your Local Project and Org

As a best practice, if conflicts exist for components in your local project or in the org, resolve them before moving forward. You can resolve the conflict manually, or overwrite one version of a component with another. Only overwrite changes if you're certain that the new version is the one you want to use.

Say you run `project deploy preview` and see conflicting changes between your local project and in the org. For example, this command output shows that `WidgetClass` has conflicting changes but `GizmoClass` is ready to be deployed.

```nolang
sf project deploy preview --target-org DevSandbox

Conflicts [1]. Run the command with the --ignore-conflicts flag to override.
 Type      Fullname    Path
 ───────── ─────────── ───────────────────────────────────────────────────────
 ApexClass WidgetClass force-app/main/default/classes/WidgetClass.cls-meta.xml

No files will be deleted.

Will Deploy [1] files.
 Type      Fullname   Path
 ───────── ────────── ──────────────────────────────────────────────────────
 ApexClass GizmoClass force-app/main/default/classes/GizmoClass.cls-meta.xml

No files were ignored. Update your .forceignore file if you want to ignore certain files.

```

If you try to actually deploy the source, Salesforce CLI reports the conflict again and stops the operation from completing. You see similar conflict messages when you run `project retrieve preview`. To successfully deploy or retrieve, first resolve the conflicts, and then overwrite either your local project or the org with the resolved file. Let’s see how this works.

## Overwrite Conflicting Changes

If you decide that the local version is correct, overwrite the conflicting change in the org by including the `--ignore-conflicts` flag when you deploy. In our example, because only `WidgetClass` has conflicting changes, let’s first deploy just that component to get rid of the conflicts and then deploy the non-conflicting source later.

```nolang
sf project deploy start --metadata ApexClass:WidgetClass --ignore-conflicts --target-org DevSandbox
```

The DevSandbox org now has the same version of `WidgetClass` that was in your local project. When you run `project deploy preview` again you see no conflicting changes messages.

If, however, you decide that the version of `WidgetClass` in the org is the correct one, overwrite your local copy by retrieving the DevSandbox org version while ignoring conflicts.

```nolang
sf project retrieve start --metadata ApexClass:WidgetClass --ignore-conflicts --target-org DevSandbox
```

Your local project now has the same version of `WidgetClass` that was in your org.

Well done, you resolved the conflict! Now run `project deploy start` without any special flags to finish deploying `GizmoClass` and any other new local source.

```nolang
sf project deploy start --target-org DevSandbox
Deploying v59.0 metadata to test-ikspctiorkzs@example.com using the v59.0 SOAP API.
Deploy ID: 0Af8D00000pNtEUSA0
Status: Succeeded | ████████████████████████████████████████ | 1/1 Components (Errors:0) | 0/0 Tests (Errors:0)

Deployed Source
=====================================================================================
| State   Name       Type      Path
| ─────── ────────── ───────── ──────────────────────────────────────────────────────
| Created GizmoClass ApexClass force-app/main/default/classes/GizmoClass.cls
| Created GizmoClass ApexClass force-app/main/default/classes/GizmoClass.cls-meta.xml

```

**See Also**

- [_VS Code Documentation_: Detect Conflicts on Deploy](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/detect-conflicts.html)
