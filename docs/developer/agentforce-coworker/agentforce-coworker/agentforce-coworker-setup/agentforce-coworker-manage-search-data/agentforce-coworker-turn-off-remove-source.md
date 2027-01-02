---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb318fcd71df0e3cbafd0b90782a14c4f79a50cca5a29d1b3ccf30cde4908040
title: Turn Off or Remove a Data Source in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-search-data/agentforce-coworker-turn-off-remove-source.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-off-remove-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 411222f596de74950ca431139bcf3f81b5314070956089eca1106dcaa12568cb
products:
  - Agentforce
---
# Turn Off or Remove a Data Source in Agentforce Coworker

Turn off a data source to temporarily hide it from search results while preserving its configuration. Remove a data source to move its Data Model Objects (DMOs) to the Unassigned row in the Manage Data table — a catch-all Data 360 source that is disabled by default.

| **REQUIRED EDITIONS, ROLES, AND PERMISSIONS**               |                                                                    |
| ----------------------------------------------------------- | ------------------------------------------------------------------ |
| Available in:                                               | Enterprise, Unlimited, and Agentforce 1 Editions                   |
| To turn off or remove a data source in Agentforce Coworker: | Salesforce Admin Role and Agentforce Coworker Admin Permission Set |

1. On the Agentforce Coworker setup page, go to **Manage Data**.
2. **To turn off a data source:** In the **Enabled for Agentforce Coworker** column, turn off the toggle for the source. To re-enable it, turn the toggle back on. Turning off a source preserves custom query configurations, such as those in [Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&type=5).
3. **To remove a data source:** Select the dropdown at the end of the source's row, then select **Remove from Agentforce Coworker**. The source's DMOs move to the **Unassigned** row in the Manage Data table, which is disabled by default, so the DMOs aren't searchable.

**note:** Neither action deletes the underlying DMOs or search indexes, or stops the search index from consuming credits. To stop credit consumption, [disable the search index](https://help.salesforce.com/s/articleView?id=ai.search_disable_object_index.htm&type=5) in Search Manager.
