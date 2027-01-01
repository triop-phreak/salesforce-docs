---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51504dce6b7e61371392d77caade06532c5c323059a24adf2dcf27db3beba4f9
title: Rebuild the Relationship Graph Party Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_rebuild_the_relationship_graph_party_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_rebuild_the_relationship_graph_party_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b374695a91fcd1bc167b316e310d4361a59be4924206427043bc4d9944cada65
description: A customer that installs the Vlocity applications package in an existing org must run the Vlocity party maintenance job to create Party records for each account and contact that already exists. When it creates the Party records, the party maintenance job also updates each account or contact to identify it as the party it created.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Rebuild the Relationship Graph Party Records

A customer that installs the Vlocity applications package in an existing org must run the Vlocity party maintenance job to create Party records for each account and contact that already exists. When it creates the Party records, the party maintenance job also updates each account or contact to identify it as the party it created.

Account.PartyId\_\_c is set to the ID of the created Party\_c record. As a result, the Last Modified By and Last Modified Date fields on every Account or Contact record updates with the user who ran the party maintenance job and the time the job updated the record.

The party maintenance job updates only the Party field, NS\_PartyId\_\_c. However, the party maintenance job deletes the existing Last Modified By and Last Modified Date field values, so it can be confusing if another value on the record changed just before the job. In addition, some integration solutions and reports may use the Last Modified Field, so all records would be processed when typically, only a few would have been processed.

The relationship graph relies on the Vlocity party model to generate the records behind the visual map. When the party model records are not created, the relationship graph may appear incorrectly or be missing connections.

If you are concerned about the volume of records that integrations or reports might pick up, run a performance test in a full sandbox before running the party maintenance job in production. Consider exporting all Account and Contact records just before running the party maintenance job to have a copy of the Account and Contact values before you ran the job.

If you are concerned about the volume of updates, you can spread them out over time. Also, working with Salesforce support, you can obtain the ability to directly set the Last Modified By and Last Modified Date values.

To rebuild missing connections:

1. Go to the Vlocity Party Maintenance tab.
2. Next to Vlocity Party Analysis, click **Start**.
    
    ![The Vlocity Party Analysis job on the Party Maintenance page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_vlocityadministrationpartymaintenance.jpg)
3. If the analysis results show that there are missing connections, next to Vlocity Party Maintenance, click **Start**.
    
    ![The Vlocity Party Maintenance job on the Party Maintenance page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_vlocitypartymaintenance.jpg)
4. This process may take some time to complete. When it is complete, you will receive an email message.
    
    After the batch process is complete, the relationship graph displays all of the connections that were previously missing.