---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b7cd9806f8804b3b632a4a4ed898c5448757b7f252914f301f98714c4c2279d
title: Disable the Default System Admin in a Developer Edition with Agentforce and Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_dev_ed_agentforce_dc_disable_default_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_dev_ed_agentforce_dc_disable_default_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92e778aeae2aba3625c1699594cbeab14b2bb591fa0d2f79c70a0a1c1bd0406a
description: To set up your Developer Edition (DE) org, Salesforce created a default user with System Administrator privileges. To help keep the data in your DE org secure, we recommend that you disable this user so that the only system admin is you.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Disable the Default System Admin in a Developer Edition with Agentforce and Data Cloud

To set up your Developer Edition (DE) org, Salesforce created a default user with System Administrator privileges. To help keep the data in your DE org secure, we recommend that you disable this user so that the only system admin is you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

First, change some key settings from the default user to yourself. Then you can disable the default user. Make all these changes in Setup.

1. Change the default workflow user to yourself.
    1. In Setup, enter Process Automation in the Quick Find box and select **Process Automation Settings**.
    2. For Default Workflow User, click the lookup icon, enter your name, and click **Go!**
    3. Select your name in the search results and save your change.
2. Change the default lead owner to yourself.
    1. Enter Lead in the Quick Find box and select **Lead Settings**.
    2. Click **Edit**.
    3. In the Lead Queue Settings section, click the lookup icon, enter your name, and click **Go!**
    4. Select your name in the search results and save your change.
3. Change the default case owner and the automated case user to yourself.
    1. Enter Support in the Quick Find box and select **Support Settings**.
    2. Click **Edit**.
    3. In the Support Settings section, click the lookup icon for the first field in the section, enter your name, and click **Go!**
    4. Select your name in the search results.
    5. In the same section, for Automated Case User, click the lookup icon, enter your name, and click **Go!**
    6. Select your name in the search results and save your changes.
4. Delete the lead assignment, case assignment, and case escalation rules.
    1. Enter Rules in the Quick Find box to reveal several options for rules to select.
    2. Under Marketing, select **Lead Assignment Rules**.
    3. Next to the Standard rule, click **Del** and confirm your change.
    4. Follow these same steps for **Case Assignment Rules** and **Escalation Rules**, both under Service.
5. Update the default lead owner to yourself.
    1. Enter Web in the Quick Find box and select **Web-to-Lead**.
    2. Click **Edit**.
    3. For Default Lead Creator, click the lookup icon, enter your name, and click **Go!**
    4. Select your name in the search results and save your change.
6. Now you can disable the default user with System Administrator privileges that Salesforce created.
    1. Enter Users in the Quick Find box and select Users.
    2. Next to the default user with System Admin privileges (this user’s name is likely “EPIC, OrgFarm”), click **Edit**.
    3. Deselect **Active**, click **OK**, and save your change.
7. Optional: Change the company primary contact to yourself.
    1. Enter Company in the Quick Find box and select **Company Information**.
    2. Click **Edit**.
    3. Click the lookup icon next to Primary Contact, select your name, and save your change.