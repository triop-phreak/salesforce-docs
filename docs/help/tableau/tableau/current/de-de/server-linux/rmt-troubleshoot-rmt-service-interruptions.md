---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08411631ff96873e679b23afe15a133397ad113c173a187d5a434f7941580245
title: Fehlerbehebung bei Dienstunterbrechungen des RMT-Servers
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bf7de028dceaf3eb63fdc332463787a2fc7af4080460f75ba65948851e4abb3
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung bei Dienstunterbrechungen des RMT-Servers

Möglicherweise treten Dienstunterbrechungen auf, da der RMT-Server regelmäßig angehalten wird. Dies liegt höchstwahrscheinlich daran, dass Resource Monitoring Tool mit Dienstkonten konfiguriert wurde, die nicht Ihren internen IT-Richtlinien entsprechen. Viele IT-Abteilungen setzen Automatisierungstools ein, die Berechtigungen für Konten entziehen, welche als nicht konform mit ihren Standards gelten. Diese sind die Ursache für die Dienstunterbrechungen.

**Vorübergehende Lösung:** Starten Sie den RMT-Server neu, indem Sie `rmtadmin start -master` ausführen.

**Langfristige Lösung:** Sie können entweder Resource Monitoring Tool so konfigurieren, dass sie unter einem Konto ausgeführt wird, das Ihren internen Governance-Richtlinien entspricht (empfohlen), oder alternativ mit Ihrer IT-Abteilung zusammenarbeiten, um eine Ausnahme von der Richtlinie zu erhalten.

## Wer kann dies tun?

Sie müssen Administrator auf dem Computer sowie Resource Monitoring Tool\-Administrator sein, um Änderungen an Konfigurationen und Datenbanken vorzunehmen.