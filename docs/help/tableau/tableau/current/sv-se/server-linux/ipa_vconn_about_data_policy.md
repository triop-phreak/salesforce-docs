---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af14696a4819103f93889519e9321c3153eeab3c290f75e0ceba2808c0a9c82f
title: Om datapolicyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40fa002ff68cda7574bbd5e4fb4993cc671da3f20fb67a36d725707eb6e14731
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om datapolicyer

Använd en datapolicy när du vill ha säkerhet på radnivå i en eller flera tabeller i anslutningen. Datapolicyer tillämpas på både live- och extraktanslutningar.

En datapolicy har tre huvudkomponenter:

![Exempel på tre komponenter i en datapolicy](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_policy_components.png)

1. Tabellerna som den tillämpas på, kallade policytabeller. Det här är tabellerna som filtreras.
2. De mappade kolumnerna som definierar relationerna mellan tabeller (t.ex. mellan berättigande- och faktatabeller) och mellan tabellkolumner och policykolumner. En policykolumn är den kolumn som används för att filtrera data.
3. Policyvillkoret, som är ett uttryck som utvärderas för varje rad när frågan körs. Om det är TRUE visas raden i frågan.

Kom igång genom att klicka på ![Skapa knapp för Ny policy](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Create_New_Policy_btn.png).

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm)

## Relaterade uppgifter

[Om redigeraren för virtuella anslutningar](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_editor.htm)

[Lägg till tabeller till anslutningen](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_add_tables.htm)

[Skapa och testa datapolicyer](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_create_data_policy.htm)

Hittar du inte vad du behöver?

Gå online och se [all Tableau-hjälp](https://www.tableau.com/sv-se/support/help)