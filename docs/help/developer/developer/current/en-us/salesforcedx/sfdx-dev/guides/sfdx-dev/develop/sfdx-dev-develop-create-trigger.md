---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9606d2976eb72c1872bdff86c68ce0a6374bb115e119155f90f86354bc9d64fe
title: Create an Apex Trigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-create-trigger.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-trigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c835a7f784f3db6beafb57978ea61ad55145be1e9b93b5564fb54d3c8fe57fe
products:
  - Salesforce Platform
---

# Create an Apex Trigger

Use Apex triggers to perform custom actions before or after a change to a Salesforce record, such as an insertion, update, or deletion. You can use Salesforce CLI to create Apex triggers in your local Salesforce DX project. The generated files live in a `triggers` directory in a package directory of your project.

1.  Open a terminal (macOS and Linux) or command prompt Windows and change to your Salesforce DX project directory.

2.  Create the triggers directory in the location you want to generate the Apex trigger. For example, if you want to generate it in the default package directory, create the `force-app/main/default/triggers` directory if it doesn’t exist.

3.  Generate the Apex trigger; specify the trigger name with the `--name` flag and the `triggers` directory with the `--output-dir` flag.

    ```nolang
    sf apex generate trigger --name myTrigger --output-dir force-app/main/default/triggers
    ```

    By default, the generated trigger is for `before insert` events on the generic sObject. Use the `--event` and `--sobject` flags to change these default values. This example generates a trigger that fires before and after an insert into the Account object.

    ```nolang
    sf apex generate trigger --name myTrigger --event 'before insert,after insert' --sobject Account --output-dir force-app/main/default/triggers
    ```

The command generates two files.

- `myTrigger.trigger-meta.xml`—metadata file
- `myTrigger.trigger`—Apex trigger source file

Use the `project deploy start` command to deploy the new Apex trigger to your org.

```nolang
sf project deploy start --metadata ApexTrigger:myTrigger --target-org myscratch
```

**See Also**

- [_Apex Developer Guide_: Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)
- [_Trailhead_: Apex Triggers](https://trailhead.salesforce.com/en/modules/apex_triggers)
- [_VS Code Command_: SFDX: Create Apex Trigger](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/apex-overview.html)
