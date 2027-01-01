---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1326cffc459b10b6aca400535d60a70746a3ed0615bbcecdd58b8750d51f4e7
title: Reuse Autolaunched Flow Logic Across Your Flexcards (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_omnistudio_flexcard_autolaunched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_flexcard_autolaunched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e4dcd59b27495976f11eb1960a2de8ba1e2b407c62300e09f778b356b45043
description: Set an active autolaunched flow as a Flexcard data source or invoke a flow directly from a Flexcard action. Reuse existing autolaunched flow logic across your Flexcards to keep business logic centralized. The autolaunched flow data source is available in the Omnistudio standard designer.
products:
  - Cross Cloud
release: "264"
---
# Reuse Autolaunched Flow Logic Across Your Flexcards (Generally Available)

Set an active autolaunched flow as a Flexcard data source or invoke a flow directly from a Flexcard action. Reuse existing autolaunched flow logic across your Flexcards to keep business logic centralized. The autolaunched flow data source is available in the Omnistudio standard designer.

**Where:** This change applies to Lightning Experience and Experience Cloud sites in Enterprise, Performance, and Unlimited editions where Omnistudio is enabled.

**How:** From the App Launcher, find and select **Flexcards**. From the Flexcards list view, open an existing Flexcard or create a new one. In the standard designer, open the Setup panel and go to the Datasource section. From the Data Source Types dropdown, select **Autolaunched Flow**. In the Autolaunched Flows field, search for and select the active autolaunched flow that you want to run. In the Input Map section, click **Import**, select an autolaunched flow key-value map, and click **Import**. Save your changes. To run an autolaunched flow from a card interaction instead, add an Action element, set the action type to Data, and select **Autolaunched Flow**.

#### See Also

- [_Salesforce Help for Omnistudio_: Autolaunched Flows in Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&language=en_US)