---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4355b2dadc0db49416ef17ddfb86a9fc85fd9ba3e8e5be65787c32939ec7529
title: Private Connect
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdd09a2d7288823517d8475991e66efb84bdc46f15efaa84a8a4ee2f05682c75
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Private Connect

Private Connect verwendet AWS PrivateLink, um sichere, private und dedizierte Verbindungen zwischen Ihren Netzwerkumgebungen und Tableau Cloud bereitzustellen. Da der Datenverkehr vollständig über private Adressräume geleitet wird, durchqueren Ihre Daten niemals das öffentliche Internet. Diese Netzwerkisolation hilft, strenge Sicherheitsrichtlinien und Compliance-Vorschriften (wie DSGVO, HIPAA und CCPA) einzuhalten.

## Outbound Private Connect

Outbound Private Connect erlaubt es Benutzern, eine sichere Verbindung von Tableau Cloud zu Cloud-gehosteten Datenanbietern herstellen. Es beschränkt den Datenverkehr auf private Netzwerke und kann die Architektur vereinfachen, da die Notwendigkeit anderer Tools (wie Tableau Bridge) entfällt. Einmal eingerichtet, verwenden Creators einfach eine spezielle Verbindungsadresse, wie sie es bei einer standardmäßigen Datenbankverbindung tun würden.

Weitere Informationen finden Sie unter [Outbound Private Connect](https://help.tableau.com/v0.0/online/de-de/private_connect_setup_overview.htm).

## Inbound Private Connect

Inbound Private Connect sichert den Datenverkehr, der vom Netzwerk Ihrer Organisation zu Tableau Cloud verläuft. Es unterstützt Standardinteraktionen über eine private Verbindung, einschließlich Webbrowser-Zugriff. Tableau Desktop\-Veröffentlichung, Tableau Bridge-Verbindungen und API-Aufrufe. Dadurch werden Ihre Analysedaten, Benutzersitzungen und Anmeldeseiten vollständig vom öffentlichen Internet isoliert.

Weitere Informationen finden Sie unter [Inbound Private Connect](https://help.tableau.com/v0.0/online/de-de/private_connect_inbound.htm).

## Andere Artikel in diesem Abschnitt