---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60c72dd8464763ea68a803a2d98f5199632d96359a8384bee452734bb52b5c05
title: Gewährleisten des Zugriffs auf Abonnements und datengesteuerte Warnungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc5d4571cc812c4ea8bace5d0fc3009c406f1ec04ea20f3b286a6ad191840e13
description: Ensure users can access subscriptions and data-driven alerts.
---
[Zum Hauptinhalt springen](#main-content)

# Gewährleisten des Zugriffs auf Abonnements und datengesteuerte Warnungen

Damit Benutzer die Schaltflächen "Abonnieren" und "Warnungen" in der Tableau Server\-Symbolleiste sehen und die entsprechenden E-Mails erhalten können, gehen Sie wie folgt vor:

- **SMTP- und Ereignisbenachrichtigungen auf Tableau Server** konfigurieren: Siehe [Einrichten einer Site für Abonnements](https://help.tableau.com/v0.0/server-linux/de-de/subscribe.htm).
- **Stellen Sie sicher, dass Benutzer eine E-Mail-Adresse haben unter Tableau Server**: Benutzer können Ihre E-Mail-Adresse über [die Seite mit ihren Kontoeinstellungen](http://onlinehelp.tableau.com/current/pro/desktop/de-de/useracct.htm) anpassen.
- **Datenbank-Anmeldedaten einbetten oder diese nicht anfordern**: Um Daten in einer Ansicht per E-Mail versenden zu können, muss Tableau Server ohne Benutzereinbindung auf die Daten zugreifen. Zu diesem Zweck können eine Arbeitsmappe mit eingebetteten Datenbankanmeldeinformationen, eine Tableau Server\-Datenquelle oder Daten verwendet werden, für die keine Anmeldeinformationen erforderlich sind (wie beispielsweise eine Datei, die zur Zeit der Veröffentlichung in der Arbeitsmappe enthalten ist).
- **Sicherstellen, dass Benutzer auf die erforderlichen Arbeitsmappen und Ansichten zugreifen können**: Der Zugriff auf Arbeitsmappen und Ansichten auf dem Server wird durch die Berechtigung Anzeigen gesteuert. Zum Empfangen von Bildern des Inhalts in E-Mails benötigen Benutzer zudem die Berechtigung Bild/PDF herunterladen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/v0.0/server-linux/de-de/permissions.htm#permissioncapabilities).
- **Vermeiden Sie die vertrauenswürdige Authentifizierung für eingebettete Ansichten**: Wenn Sie ein eingeschränktes Ticket (die Standardeinstellung) verwenden, um eine eingebettete Ansicht zu rendern, werden die Schaltflächen "Abonnieren" und "Warnungen" nicht eingeblendet.
    
    (Nur Warnungen) Stellen Sie sicher, dass Benutzer mit Ansichts- und Verbindungsfunktionen auf veröffentlichte Datenquellen zugreifen können.