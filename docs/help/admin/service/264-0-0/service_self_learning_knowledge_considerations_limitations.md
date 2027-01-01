---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88c6898a3aab70f4be5688a0cafcd3428b8a7bdd3b7903b80d1baadcc13dc61f
title: Considerations and Limitations for Self Learning Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_self_learning_knowledge_considerations_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_self_learning_knowledge_considerations_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97b449ac36dc3984e4e17228da5009e1d496d705158941a8b4580c354ca0329a
description: Understand the considerations and limitations of Self Learning Knowledge.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Considerations and Limitations for Self Learning Knowledge

Understand the considerations and limitations of Self Learning Knowledge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Editions with Data Cloud, with Tableau Next, Customer Signals Intelligence, Einstein Work Summaries, and Knowledge Creation enabled.</td></tr></tbody></table>

Considerations for Self Learning Knowledge:

- When configuring Customers Signals Intelligence, schedule your batch data transforms monthly. This enables Self Learning Knowledge to get the most recent insights.
- Self Learning Knowledge dashboard works on a "point in time" principle. Every time data processing is run, new contact reasons are generated. Some of the newly generated contact reasons could be duplicative with previously generated contact reasons, because those historical contact reasons were true at that time. This is intended behavior.

Known Issues and Limitations for Self Learning Knowledge:

- The setup of Self Learning Knowledge, specifically the data transform portion, can take up to 24 hours to complete on the initial run, based upon the volume of data processed.
- Currently, generating a knowledge article from a suggestion won’t delete or archive that suggestion. Users track the suggestions that they’ve acted on manually. This is a known issue that will be fixed in a later release.
- Currently, Self Learning Knowledge is not supported in companion orgs. This is a known issue that will be fixed in a later release.
- Customer Signals Intelligence deletes prior records in the Dedup EATI associations table every time the clustering run happens. As a result, old suggestions are no longer actionable even though they’re present in the Tableau dashboard. If you run the clustering service too frequently, it results in suggestions for knowledge articles you can’t create. This is a known issue that will be fixed in a later release.