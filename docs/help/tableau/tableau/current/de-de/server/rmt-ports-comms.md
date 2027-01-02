---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 853dd3ae382ca6b9fadce661d7123c88be8fccab1c08bc9cf9c086a0eaa10b10
title: Tableau Resource Monitoring Tool-Kommunikationsports
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1da67c6ee0771df4a58c9dd7f0b2ef40993f1562cd549148945f237fb542403a
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Resource Monitoring Tool-Kommunikationsports

In diesem Artikel werden die Kommunikationsports aufgeführt, die der Tableau Resource Monitoring Tool verwendet, die standardmäßige Portkonfiguration, sowie die Vorgehensweise, wie Sie diese Ports ändern können, wenn Ihre Netzwerkanforderungen andere Ports als die Standardports erforderlich machen.

## RMT-Server

Sie können die Portinformationen ändern oder aktualisieren, indem Sie Folgendes verwenden:

- Befehl [rmtadmin master-setup](https://help.tableau.com/current/server/de-de/rmt-admin-cmdline.htm#rmtadmin_master_setup)
- Weboberfläche: Wechseln Sie auf dem Computer, auf dem RMT Server installiert ist, zu: `http://localhost/setup/server`

### RMT-Server-Kommunikation

Verwendete Ports: 9001, 443 und 80

- Beim Setup wird zunächst standardmäßig Port 9001 festgelegt. Die Standardeinstellung wird jedoch nach der Erstkonfiguration in den Wert 80 geändert.
- Das selbstsignierte SSL-Zertifikat bei der Erstinstallation ist für Port 443 bestimmt. RMT-Server überwacht standardmäßig Port 80 und versucht, den Datenverkehr an 443 für SSL weiterzuleiten. Die benutzerdefinierten Zertifikate gelten auch für Port 443.
    - Die Zertifikate werden bei Benutzerdatenverkehr zum RMT-Server und während der Registrierung des Agenten per Weboberfläche verwendet.
    - Generell wird davon abgeraten, Port 443 zu wechseln. Wenn Sie ihn jedoch aufgrund Ihrer Umgebungseinschränkungen ändern müssen, müssen Sie die Portnummer beim Herstellen einer Verbindung zum RMT-Server explizit auflisten. Wenn Sie den Agenten über die Weboberfläche registrieren, müssen Sie explizit die Portnummer zum Herstellen einer Verbindung mit dem RMT-Server angeben.
- Port 80 wird für Nicht-SSL-Datenverkehr verwendet und kann entweder während der Ersteinrichtung oder nach der Installation geändert werden.
- Der RMT-Server wendet sich für REST API-Aufrufe direkt an den Tableau Server-Gateway.
- Der RMT-Server wendet sich direkt an das Tableau Server-Repository, um Informationen abzufragen, wenn PostgreSQL-Informationen angegeben sind (optional) Informationen über das Konfigurieren von SSL zwischen dem RMT-Server und dem Tableau Server-Repository finden Sie in der [Checkliste für die Vorinstallation – Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-install-checklist.htm).

### RabbitMQ

RabbitMQ ist die Komponente (Nachrichtenwarteschlange), die zum Vermitteln von Informationen zwischen Agenten und dem RMT-Server verwendet wird.

Verwendete Ports: 5671, 5672

- RabbitMQ ist installiert und überwacht Port 5671 (TLS), 5672 (nicht-TLS).
- TLS-Kommunikation für RabbitMQ ist standardmäßig aktiviert.

### PostgreSQL-Datenbank

Verwendete Ports: 5555

- Die PostgreSQL-Datenbank ist installiert und überwacht den Port 5555. Das kann nicht geändert werden.
- PostgreSQL verfügt über einen `admin`\-Benutzer, der von dem Resource Monitoring Tool verwendet wird. Der `readonly`\-Benutzer wird verwendet, um Verbindungen zu der Resource Monitoring Tool\-PostgreSQL-Datenbank in TDS-Dateien herzustellen, die in der Weboberfläche von Resource Monitoring Tool heruntergeladen werden. Weitere Informationen über das Herunterladen der TDS-Dateien finden Sie unter [Erkunden der Überwachung von Daten mithilfe von Tableau-Datenquellendateien](https://help.tableau.com/current/server/de-de/rmt-tds-files.htm).
- PostgreSQL erfordert eine SCRAM-SHA-256-Authentifizierung. Weitere Informationen finden Sie unter [Erkunden der Überwachung von Daten mithilfe von Tableau-Datenquellendateien](https://help.tableau.com/current/server/de-de/rmt-tds-files.htm).

## Agent

Verwendete Ports: 9002, 443, 5672

- Während der Installation öffnet das Agenten-Installationsprogramm einen Webbrowser, der nur für die Registrierung verwendet wird, die Port 9002 überwacht.
- Wenn die Agentenregistrierung über die Weboberfläche erfolgt, verwendet der Registrierungsprozess Port 443. Wenn die Registrierung über die Befehlszeile erfolgt, durchläuft der Registrierungsprozess RabbitMQ und verwendet Port 5672.
- Der Agent sendet Protokolldateien und WMI-Informationen per RabbitMQ über Port 5672.