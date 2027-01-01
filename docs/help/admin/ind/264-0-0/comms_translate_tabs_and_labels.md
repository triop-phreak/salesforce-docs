---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d22b0dd955e028cb196d8573d0985d0e283440a9a2b4c7eb4cf07e9db4f58d1f
title: Translate Tabs and Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_translate_tabs_and_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_translate_tabs_and_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b15dde108b9ba624e3e5fdac1f2f42f6233dad74b99f5c585cd5e5e1e2779ce
description: The process for enabling translation is to navigate to the Vlocity Product Designer (Vlocity Product console) and open the Vlocity Attribute tab/record page. Create it if it's not available. Then, get all objects from "Applicable Objects" and translate the value of each object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Translate Tabs and Labels

The process for enabling translation is to navigate to the Vlocity Product Designer (Vlocity Product console) and open the Vlocity Attribute tab/record page. Create it if it's not available. Then, get all objects from "Applicable Objects" and translate the value of each object.

1. Click Setup.
2. Search for **Rename Tabs and Labels** and open it. The Rename Tabs and Labels page appears.
3. Select the language, such as French, for which you want to translate the tab, then click Go.
4. In the Custom Tabs section, click the Edit button beside the tab you want to translate, for example, Vlocity Attribute Category. The Setup page appears.
5. Translate the **Singular** and **Plural** values, for example, Singular value = `*Vlocity Attribute Category`, Plural value = `**Vlocity Attribute Categories`.
    
    The plural label displays the name of the objects under the Applicable Objects tab within the Vlocity Attribute definition.
6. Click Save. The Object name is now changed to the selected language.
7. Repeat steps 4, 5, and 6 for all the objects on the Applicable Objects page for a Vlocity attribute record.