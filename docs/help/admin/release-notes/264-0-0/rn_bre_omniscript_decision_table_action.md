---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74dcb1422039d9cfaa3dd584e047c40340eb2bc916dc1c77ca9f3c0c0d8e86f
title: Call Decision Tables from Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_omniscript_decision_table_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_omniscript_decision_table_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a243988d18aecc0583d85ac31fc9e420823aec04930befb2f7956742e1adf354
description: Call an activated decision table directly from an Omniscript without Apex controllers or manual workarounds.
products:
  - Cross Cloud
release: "264"
---
# Call Decision Tables from Omniscripts

Call an activated decision table directly from an Omniscript without Apex controllers or manual workarounds.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine is enabled.

**How:** In Omniscript Designer or Integration Procedure Designer, drag the Decision Table action to the canvas and select an active decision table from the dropdown. Map your incoming JSON data to the table's input variables by using standard Omnistudio merge field syntax. The table's results merge back into your Omniscript or Integration Procedure JSON.

#### See Also

- [_Salesforce Help_: Call a Decision Matrix from an OmniScript](https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_omniscripts.htm&language=en_US)