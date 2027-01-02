---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f2cec5d9c9fe3ece9720127654260d580117857d2dd7c5c3c7b2d09681ea45b
title: Delete an Agent Action That Other Subagents Still Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/delete-referenced-actions.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/delete-referenced-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a458aaff799a07334b5205c4b4bc4eaa53bae7407b44714832e7317534de40f0
products:
  - Agentforce
---
# Delete an Agent Action That Other Subagents Still Reference

You can't delete a global or custom action from Agentforce Studio while other subagents or agent versions still reference it. The delete fails, and Agentforce Studio has no control to unlink the action from those subagents first. To delete the action, remove the references yourself with Tooling API and then delete the action.

## Why the Delete Fails

When you add an action to a subagent, Salesforce creates a `GenAiPluginFunctionDef` record that links the subagent (`GenAiPluginDefinition`) to the action (`GenAiFunctionDefinition`). The `Function` field on `GenAiPluginFunctionDef` is a reference to the action. Salesforce blocks the delete of an action while any `GenAiPluginFunctionDef` record still points to it, including records on other subagents and other agent versions.

The delete fails with an error such as:

```text
DEPENDENCY_EXISTS: Cannot complete this operation. This generative ai function definition is referenced elsewhere in Salesforce. Remove the usage and try again.
```

This behavior is expected. Salesforce is protecting the subagents that still use the action.

### Bulk Deletes Can Appear to Partly Succeed

If you delete several actions at once, many can succeed before a failure. For example, 20 of 21 deletes succeed in the UI, and the 21st is blocked. The 20 that succeeded had no remaining references. The 21st still has at least one `GenAiPluginFunctionDef` record on another subagent or agent version.

## Delete the Blocking References

Before you start, you need the ID of the action that you want to delete and an authorized org.

**warning:** A `GenAiPluginFunctionDef` record that belongs to an active agent version is live. Deleting it removes the action from that subagent in the running agent. Complete step 2 before you delete anything.

1. Find the blocking records. Query `GenAiPluginFunctionDef` with the action's ID.

   ```bash
   sf data query --use-tooling-api --target-org my-org \
     --query "SELECT Id, PluginId, Function FROM GenAiPluginFunctionDef WHERE Function = '<ACTION_ID>'"
   ```

   To find the action ID from its label, query `GenAiFunctionDefinition`.

   ```bash
   sf data query --use-tooling-api --target-org my-org \
     --query "SELECT Id, DeveloperName, MasterLabel FROM GenAiFunctionDefinition WHERE MasterLabel = 'Search The Web'"
   ```

2. Identify which subagent each record belongs to. Use the `PluginId` values from step 1.

   ```bash
   sf data query --use-tooling-api --target-org my-org \
     --query "SELECT Id, DeveloperName, MasterLabel FROM GenAiPluginDefinition WHERE Id IN ('<PLUGIN_ID_1>', '<PLUGIN_ID_2>')"
   ```

   In Agentforce Studio, open each subagent and check which agent versions use it. If any version is active, confirm with the agent's owner that you can remove the action from that subagent before you continue.

3. Delete each blocking record by ID. Run the command once for each `GenAiPluginFunctionDef` record.

   ```bash
   sf data delete record --use-tooling-api \
     --sobject GenAiPluginFunctionDef \
     --record-id <GenAiPluginFunctionDef_Id> \
     --target-org my-org
   ```

4. Delete the action in Agentforce Studio.

`GenAiPluginFunctionDef` is a Tooling API data record, not a metadata component. You delete it by record ID. The Metadata API `deleteMetadata()` call, which deletes components by full name, doesn't apply.

## See Also

- [GenAiFunctionDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_genaifunctiondefinition.htm) Tooling API object
- [GenAiPlugin](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugin.html) Metadata API type
