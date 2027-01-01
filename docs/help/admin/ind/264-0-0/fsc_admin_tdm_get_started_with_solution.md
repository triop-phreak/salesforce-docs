---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5039c3863620a07346f62e7056dc0ed5325ec357efb53f9669017d3b7b70fffd
title: Get Started with Transaction Dispute Management Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_get_started_with_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_get_started_with_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efdb7ca229ecd8d8db5f92c8b62d460854c57f19ba5a256749476bbcd6c25e29
description: Before you start with the Transaction Dispute Management Solution, review the prerequisites, product navigation, and considerations.
products:
  - Financial Services
release: "264"
---
# Get Started with Transaction Dispute Management Solution

Before you start with the Transaction Dispute Management Solution, review the prerequisites, product navigation, and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Financial Services Cloud</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Salesforce Go**.
2. Enter Transaction Dispute Management Solution in the Search field, and then select **Transaction Dispute Management Solution**.
3. Click **Get Started**.
4. Before you proceed to install, complete these prerequisites.
    1. [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
    2. [Disable OmniStudio Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).
    3. To use the Financial Account and related standard objects to model financial accounts and related information, [enable the Financial Account Management Standard Objects setting](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&language=en_US).
    4. To retrieve financial transactions from a core banking system, [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).
5. Click **Install**.
    1. The installation turns on Discovery Framework, Import or Export, Sample Templates, Context Definitions, and Stage Management.
    2. The installation manages admin access, configures profile visibility, and verifies org readiness for installing the solution.
    3. The installation also installs components, such as custom fields, standard value sets, Integration Procedures, Omniscripts, Expression Set, Decision Matrix, Named Credentials, Integration Definitions, assessment questions, stage definitions, stage assignments, and sample data.
    4. If the installation fails, click **View Installation Logs** on the Transaction Dispute Management Solution page to review the installation progress and troubleshoot failures. If the problem persists, contact Salesforce Customer Support.
6. After installation, complete these configuration steps.
    1. Deploy preconfigured intake forms, orchestration flows, and integration definitions for Transaction Dispute by completing the setup on the Unified Catalog feature page.
    2. To map reason codes for dispute intake and pre-arbitration requirements, add rows and values to the Determine Enrichment Provider and Card Type decision matrix.
    3. Authorize Mastercom API callouts by linking principals to user profiles to secure the connection between external and named credentials.
    4. To secure communication with the external merchant alert provider, create external credentials and a named credential.
    5. To populate dispute items with transaction details, configure the Visa Transaction Inquiry named credential to poll the Visa Resolve Online (VROL) system.
    6. To manage dispute actions like case creation and arbitration, configure the Visa Dispute Settlement named credential for the VROL system interface.
    7. Authenticate securely with external networks by configuring and saving user credentials within integration definitions.
    8. To apply the correct dispute lifecycle for VROL or Mastercom, activate the appropriate Stage Management Definition Assignment.
    9. To automatically retrieve data from VROL or Mastercom queues, schedule background jobs at your required frequency.
    10. To grant users access, assign the necessary permissions for Transaction Dispute Management Solution data and features based on a user's role and region.
    11. To verify a successful setup or troubleshoot failures during the installation process, review the installation progress and logs.