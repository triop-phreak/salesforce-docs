---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdda523dea1f0e007238a3593e99364baf723a3732e136e13c9ec33a3d8c74dd
title: Provide Access to OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provide_access_to_omniscripts_ale.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provide_access_to_omniscripts_ale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38349c13047575f654401b3706deeb3bab8862a22080fd7cbd5126963b0d14a7
description: Give standard users or agents access to OmniScripts so that they can see an OmniScript in the Actionable List Engagement component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Provide Access to OmniScripts

Give standard users or agents access to OmniScripts so that they can see an OmniScript in the Actionable List Engagement component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

List creator configures an OmniScript while assigning an actionable list to an agent.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** next to the Standard User profile or another profile that’s assigned to agents.
3. In the Standard Object Permissions section, enable the **Read** permission for the Actionable Lists object.
4. Save your changes.