---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a26e32bab053c904a3fdb02179f6cbe3b2ed0fd625d00d1aa8589496652e382
title: Gewährleisten des Zugriffs auf Abonnements und datengesteuerte Warnungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c0a5767814819fab997e2299ad40fc377c80072021f4f52482087030227dddc
description: Ensure users can access subscriptions and data-driven alerts.
---
[Zum Hauptinhalt springen](#main-content)

# Gewährleisten des Zugriffs auf Abonnements und datengesteuerte Warnungen

Damit Benutzer die Schaltflächen "Abonnieren" und "Warnungen" in der Tableau Server\-Symbolleiste sehen und die entsprechenden E-Mails erhalten können, gehen Sie wie folgt vor:

- **SMTP- und Ereignisbenachrichtigungen auf Tableau Server** konfigurieren: Siehe [Einrichten einer Site für Abonnements](https://help.tableau.com/current/server-linux/de-de/subscribe.htm).
- **Stellen Sie sicher, dass Benutzer eine E-Mail-Adresse haben unter Tableau Server**: Benutzer können Ihre E-Mail-Adresse über [die Seite mit ihren Kontoeinstellungen](http://onlinehelp.tableau.com/current/pro/desktop/de-de/useracct.htm) anpassen.
- **Datenbank-Anmeldedaten einbetten oder diese nicht anfordern**: Um Daten in einer Ansicht per E-Mail versenden zu können, muss Tableau Server ohne Benutzereinbindung auf die Daten zugreifen. Zu diesem Zweck können eine Arbeitsmappe mit eingebetteten Datenbankanmeldeinformationen, eine Tableau Server\-Datenquelle oder Daten verwendet werden, für die keine Anmeldeinformationen erforderlich sind (wie beispielsweise eine Datei, die zur Zeit der Veröffentlichung in der Arbeitsmappe enthalten ist).
- **Sicherstellen, dass Benutzer auf die erforderlichen Arbeitsmappen und Ansichten zugreifen können**: Der Zugriff auf Arbeitsmappen und Ansichten auf dem Server wird durch die Berechtigung Anzeigen gesteuert. Zum Empfangen von Bildern des Inhalts in E-Mails benötigen Benutzer zudem die Berechtigung Bild/PDF herunterladen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#permissioncapabilities).
- **Vermeiden Sie die vertrauenswürdige Authentifizierung für eingebettete Ansichten**: Wenn Sie ein eingeschränktes Ticket (die Standardeinstellung) verwenden, um eine eingebettete Ansicht zu rendern, werden die Schaltflächen "Abonnieren" und "Warnungen" nicht eingeblendet.
    
    (Nur Warnungen) Stellen Sie sicher, dass Benutzer mit Ansichts- und Verbindungsfunktionen auf veröffentlichte Datenquellen zugreifen können.