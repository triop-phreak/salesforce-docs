---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959f6fb0d6821f65d376b72dee307c15b12145cd7ec325f4d571848cfb81f02c
title: Hyper-Spooling-Vorfälle
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5db5133d6056acb61ab599016793942d7f3ef8cdcffaa2f49fb4d51ae335182
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hyper-Spooling-Vorfälle

_Hyper-Spooling_\-Vorfälle werden als Warnung protokolliert, wenn Hyper-Abfragen auf die Festplatte gespoolt werden. Dies geschieht normalerweise, wenn nicht genügend Arbeitsspeicher verfügbar ist und der Tableau Server-Daten-Engine-Prozess zum Spoolen übergeht, indem vorübergehend auf die Festplatte geschrieben wird. Das Thema [Tableau Server-Daten-Engine](https://help.tableau.com/v0.0/server-linux/de-de/data_engine2_intro.htm) beschreibt dies ausführlicher im Abschnitt zur Speichernutzung.

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.