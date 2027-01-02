---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7050a99627f46a9a9b639923d09863dc9642917d47f903e12e0b8a3588bf7271
title: Set Up Agentforce Coworker in a Companion Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-setup-dc1-companion.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-setup-dc1-companion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22adc26a4bfdcb50e0acf38955db7ca046062b352a979361ece93260100acb2c
products:
  - Agentforce
---
# Set Up Agentforce Coworker in a Companion Org

Set up Agentforce Coworker in a Data Cloud One companion org so that users can search shared data. Complete setup in both the home org and companion org.

| **REQUIRED EDITIONS, ROLES, AND PERMISSIONS**                  |                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Available in:                                                  | Enterprise, Unlimited, and Agentforce 1 Editions                   |
| To turn on, configure, or grant access to Agentforce Coworker: | System Admin Profile and Agentforce Coworker Admin Permission Set |

## Before You Begin

- Verify that your org uses a Data Cloud One [companion org](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connections.htm&type=5).
- To use a new shared data space, first [create your new Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&type=5).
- Make sure that the data space you plan to use is [shared with your companion org](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&type=5).

## Phase 1: Configure the Home Org

**note:** If Agentforce Coworker is already on in the home org, either plan to share the data space used in the home org or use a different home org that doesn't already have Agentforce Coworker enabled.

1. In your home org, go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-open-setup-page.md).
2. Follow the steps in [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html).
3. (Optional) To make objects searchable in the companion org, first [make Data 360 Objects searchable](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-existing-data-sources.html) in the home org.

## Phase 2: Connect the Companion Org

1. In your companion org, [verify these statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_monitoring.htm&type=5):
   - Connection Status is “Active.”
   - Companion Sync Status is “Succeeded.”
   - Initialization Status for the data space used by Agentforce Coworker is “Active.”
2. Set a Data Cloud Governance policy for the shared data space. Agentforce Coworker needs access to the object types in your data space to search them.
   - For most setups, [set an Allow All Objects policy](https://help.salesforce.com/s/articleView?id=data.c360_a_create_allow_all_policy.htm&type=5).
   - If your organization requires more control, [configure a custom policy](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&type=5) instead.
3. Follow the steps in [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html).
