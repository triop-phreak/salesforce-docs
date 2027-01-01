---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9e3503c7143f6c11c46deb9a7e3b32a5ff2828c0b907df416aef6f1a644e41c
title: Make Slack Searchable in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-search-data/agentforce-coworker-connect-to-new-data-sources.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-new-data-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b76ea3f387f753df728995b88427bf7eac54e76249da53486bfb68c7f3527b
products:
  - Agentforce
---
# Make Slack Searchable in Agentforce Coworker

To search Slack data with Agentforce Coworker, first connect Slack to your Salesforce org. This part of the Agentforce Coworker setup process is optional but recommended.

| **REQUIRED EDITIONS, ROLES, AND PERMISSIONS**                  |                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Available in:                                                  | Enterprise, Unlimited, and Agentforce 1 Editions                   |
| To turn on, configure, or grant access to Agentforce Coworker: | System Admin Profile and Agentforce Coworker Admin Permission Set |

**note:** For more detailed setup instructions, visit [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).

1. [Request a connection](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#:~:text=steps%20in%20Salesforce.-,Step%201%3A,-Request%20a%20Salesforce) to Salesforce in your Slack workspace (Tools & Settings).
2. [Approve the request](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#:~:text=account%20in%20Slack.-,Step%202%3A,-Approve%20the%20request) in the Setup menu in Salesforce.
3. [Activate the connection](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#manage-your-connection:~:text=click%20Approve.-,Step%203%3A,-Activate%20the%20connection) in your Slack workspace (Tools & Settings). Slack and Salesforce are now connected.
4. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-open-setup-page.md).
5. Under Manage Data, click **Add Data Source**.
6. Select **Slack** as a data source.

**note:** Slack is a preconfigured data source, meaning the searchable fields and result settings are preprogrammed for you and can't be changed.

7. Click **Next**.
8. Click **Save**.

