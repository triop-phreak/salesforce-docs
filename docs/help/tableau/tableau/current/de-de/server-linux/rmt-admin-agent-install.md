---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 056401da469b24c40e69e94dc142c3101b01deabfbabbdea252609f343e2bd74
title: Installation des Agenten über die Webschnittstelle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 123bcefeacc33575daa5457d0f6483ae338bd0b5cbf0b1c82a34e89eab2ff6fb
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Installation des Agenten über die Webschnittstelle

Der Agent ist ein kompakter Prozess, der nur minimale Serverressourcen beansprucht und Daten an den Resource Monitoring Tool Server (RMT-Server) sendet. Installieren Sie den Resource Monitoring Tool\-Agenten auf jedem Ihrer Tableau Server-Knoten. Wenn Sie einen Agenten installieren und registrieren möchten, laden Sie die Agent-Bootstrap-Konfigurationsdatei herunter, und speichern Sie diese an einem Speicherort, der von den Resource Monitoring Tool\-Agent-Knotenpunkten aus zugänglich ist.

Die Installation über die Weboberfläche wird derzeit nur für Windows-Installationen unterstützt. Wenn Sie eine Installation unter Linux durchführen möchten, finden Sie weitere Informationen unter [Installieren des Agenten mithilfe der Befehlszeile](https://help.tableau.com/current/server-linux/de-de/rmt-admin-agent-install-cli.htm).

**Hinweis**: Seit Version 2026.3.4 hat ein Update des Windows-Installationsprogramms den Installationsablauf geringfügig verändert.

## Vor der Installation

- Laden Sie die Bootstrap-Datei herunter. **Bootstrap-Dateien sind nach dem Herunterladen nur 24 Stunden lang gültig. Wenn die von Ihnen verwendete Datei älter als 24 Stunden ist, müssen Sie die Bootstrap-Datei neu generieren.**
- Die Agentenregistrierung muss sowohl über einen https-Endpunkt als auch über RabbitMQ kommunizieren, um sie abzuschließen. Stellen Sie sicher, dass die beiden Ports 443 und 5672 für diese Kommunikation geöffnet sind.

## Schritte zum Herunterladen der Agent Bootstrap-Datei

Gehen Sie wie folgt vor, sofern Sie die Bootstrap-Datei noch nicht vom RMT-Server heruntergeladen haben.

1. Wählen Sie mithilfe der Webschnittstelle (_https://<hostname>_) auf dem RMT-Server im Menü Admin (Verwaltung) den Eintrag Environments (Umgebungen) aus.
2. Die Bootstrap-Datei kann direkt von der Registerkarte für die Umgebungsübersicht auf der Startseite heruntergeladen werden.
    
    **Hinweis:** Wenn Sie im Rahmen des RMT-Server-Setups keine Umgebung erstellt haben, führen Sie die im Thema [Installation des RMT-Servers über die Weboberfläche](https://help.tableau.com/current/server-linux/de-de/rmt-admin-master-install.htm) beschriebenen Schritte 12 bis 15 aus.
3. Speichern Sie die Bootstrap-Konfigurationsdatei an einem Ort, auf den von den Tableau Server-Knotenpunkten aus zugegriffen werden kann, auf denen Sie den Resource Monitoring Tool Agenten installieren.

## Schritte zur Installation des Agenten

Die Installation über die Weboberfläche wird derzeit nur für [Windows-Installationen](https://help.tableau.com/current/server-linux/de-de/rmt-admin-agent-install.htm#steps-to-install-agent) unterstützt. Wenn Sie eine Installation unter Linux durchführen möchten, finden Sie weitere Informationen unter [Installieren des Agenten mithilfe der Befehlszeile](https://help.tableau.com/current/server-linux/de-de/rmt-admin-agent-install-cli.htm).

## Wer kann dies tun?

Zum Installieren des Resource Monitoring Tools müssen Sie über Folgendes verfügen:

- Administratorberechtigungen für den Computer, auf dem Sie Resource Monitoring Tool installieren.
- Site-Rolle „Tableau Server-Administrator“

## Nächste Schritte

[Resource Monitoring Tool-Serverkonfiguration](https://help.tableau.com/current/server-linux/de-de/rmt-config-configGui.htm#post-install-config)