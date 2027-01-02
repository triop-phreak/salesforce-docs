---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19bf7aedb41619f60602a80dfbd0b39e318a2c7965e08616e71efeb366f4215a
title: Hyper-Spooling-Vorfälle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1325f36007e487ae239d7cebdc4fa5fe9466906b14edb2425913f5434fe8f0cb
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hyper-Spooling-Vorfälle

_Hyper-Spooling_\-Vorfälle werden als Warnung protokolliert, wenn Hyper-Abfragen auf die Festplatte gespoolt werden. Dies geschieht normalerweise, wenn nicht genügend Arbeitsspeicher verfügbar ist und der Tableau Server-Daten-Engine-Prozess zum Spoolen übergeht, indem vorübergehend auf die Festplatte geschrieben wird. Das Thema [Tableau Server-Daten-Engine](https://help.tableau.com/current/server-linux/de-de/data_engine2_intro.htm) beschreibt dies ausführlicher im Abschnitt zur Speichernutzung.

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.