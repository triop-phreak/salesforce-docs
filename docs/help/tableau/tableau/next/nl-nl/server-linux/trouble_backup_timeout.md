---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7720c3d0c088cd6258754d3708b1ee8ba0af95bbe2c603f7588ba4ad4b97a843
title: Problemen met back-up van Tableau Services Manager (TSM) oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e37e08ab47d6f1d614c1b554561fa6438c9f41afb8e43502e07c4c98d1d48187
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met back-up van Tableau Services Manager (TSM) oplossen

## Back-up kan niet worden gestart omdat services niet starten

Wanneer u een back-up maakt van Tableau Server, moet u eerst controleren of belangrijke services worden uitgevoerd. Zo niet, dan moet u deze starten. Als deze services niet kunnen worden gestart:

- Actieve opslagplaats
- Bestandsarchief
- Clustercontroller

zal elke poging om een back-up van Tableau Server te maken, mislukken met een van de volgende fouten:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Om een back-up van Tableau Server te kunnen maken moet u zorgen dat deze processen kunnen worden gestart.