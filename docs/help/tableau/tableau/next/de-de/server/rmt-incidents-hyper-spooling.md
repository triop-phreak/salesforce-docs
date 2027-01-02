---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eb874e04790e6f872fb3ec35e5f3d0cd649249d5e280d632e864d6793d4594e
title: Hyper-Spooling-Vorfälle
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb0fdab45494b3961c2451d92b614361387dc06375a1049ac9ce8ee1528eb15d
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hyper-Spooling-Vorfälle

_Hyper-Spooling_\-Vorfälle werden als Warnung protokolliert, wenn Hyper-Abfragen auf die Festplatte gespoolt werden. Dies geschieht normalerweise, wenn nicht genügend Arbeitsspeicher verfügbar ist und der Tableau Server-Daten-Engine-Prozess zum Spoolen übergeht, indem vorübergehend auf die Festplatte geschrieben wird. Das Thema [Tableau Server-Daten-Engine](https://help.tableau.com/v0.0/server/de-de/data_engine2_intro.htm) beschreibt dies ausführlicher im Abschnitt zur Speichernutzung.

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.